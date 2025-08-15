import { useContext } from 'react';
import { Address, Cell, Sender, SenderArguments, toNano } from '@ton/core';
import { TonClient, JettonMaster } from '@ton/ton';
import { SendTransactionRequest } from '@tonconnect/sdk';
import { CHAIN, useTonConnectUI, useTonWallet, TonConnectUI, useTonAddress } from '@tonconnect/ui-react';
import { env } from '@/envs';
import { JettonWallet } from '@/hooks/JettonWallet';
import { TonClientContext } from '@/utils/context/TonContext';

export const USDT_MASTER_ADDRESS = Address.parse(env.usdtContractAddress);
const INVOICE_WALLET_ADDRESS = Address.parse(env.adminWallet);
const JETTON_TRANSFER_GAS_FEES = toNano('0.038');

export const sleep = (seconds: number) => {
    return new Promise((resolve) => setTimeout(resolve, seconds * 1000));
};

export const useTonConnect = (): {
    sender: Sender;
    connected: boolean;
    walletAddress: Address | null;
    userAddress: string;
    network: CHAIN | null;
    tonConnectUI: TonConnectUI;
    tonClient: TonClient | undefined;
    sendTon: (amount: number) => Promise<string>;
    sendUsdt: (amount: number) => Promise<string>;
} => {
    const [tonConnectUI] = useTonConnectUI();
    const wallet = useTonWallet();
    const userAddress = useTonAddress();
    const { tonClient } = useContext(TonClientContext);

    const walletAddress = wallet?.account?.address ? Address.parse(wallet.account.address) : undefined;
    return {
        sender: {
            send: async (args: SenderArguments) => {
                await tonConnectUI.sendTransaction({
                    messages: [
                        {
                            address: args.to.toString(),
                            amount: args.value.toString(),
                            payload: args.body?.toBoc()?.toString('base64')
                        }
                    ],
                    validUntil: Date.now() + 5 * 60 * 1000 // 5 minutes for user to approve
                });
            },
            address: walletAddress
        },

        connected: !!wallet?.account?.address,
        walletAddress: walletAddress ?? null,
        userAddress,
        network: wallet?.account?.chain ?? null,
        tonConnectUI,
        tonClient,

        sendTon: async (amount: number) => {
            if (!tonClient || !walletAddress) return '';

            const transaction: SendTransactionRequest = {
                validUntil: Date.now() + 5 * 60 * 1000, // 5 minutes
                messages: [
                    {
                        address: env.adminWallet,
                        amount: String(amount)
                    }
                ]
            };

            const oldTransactions = await tonClient.getTransactions(walletAddress, { limit: 1, archival: true });
            const oldHash = oldTransactions.length > 0 ? oldTransactions[0].hash().toString('hex') : '';
            console.log(oldHash, 'oldHash');

            let count = 0;
            const trxChecker = async () => {
                try {
                    const newTransaction = await tonClient.getTransactions(walletAddress, { limit: 1, archival: true });
                    const newHash = newTransaction[0].hash().toString('hex');
                    if (oldHash === newHash) {
                        if (count > 15) {
                            console.log('network error stop')
                            throw new Error('Network Error');
                        } else {
                            await sleep(5);
                        }
                        count++;
                        return await trxChecker();
                    } else {
                        console.log(newHash, 'newHash')
                        return newHash;
                    }
                } catch (error) {
                    console.log(error, 'during trx checker');
                    await sleep(5);
                    return await trxChecker();
                }
            };

            try {
                const txboc = await tonConnectUI.sendTransaction(transaction);
                const cell = Cell.fromBase64(txboc.boc);
                const tx = cell.hash().toString('hex')

                console.log(tx, 'newHash')

                return tx;
            } catch (error) {
                console.log(error, 'error when check ton');
                return await trxChecker();
            }
        },
        sendUsdt: async (amount: number) => {
            if (!tonClient || !walletAddress) return '';
            const jettonMaster = tonClient.open(JettonMaster.create(USDT_MASTER_ADDRESS));
            const usersUsdtAddress = await jettonMaster.getWalletAddress(walletAddress);

            // // Here, we get old transaction id first.
            const oldTransactions = await tonClient.getTransactions(usersUsdtAddress, { limit: 1, archival: true });
            const oldHash = oldTransactions.length > 0 ? oldTransactions[0].hash().toString('hex') : '';
            console.log(oldHash, 'oldHash');

            const jettonWallet = tonClient.open(JettonWallet.createFromAddress(usersUsdtAddress));
            let count = 0;

            const trxChecker = async () => {
                try {
                    const newTransaction = await tonClient.getTransactions(usersUsdtAddress, { limit: 1, archival: true });
                    const newHash = newTransaction[0].hash().toString('hex');
                    if (oldHash === newHash) {
                        if (count > 15) {
                            throw new Error('Network Error');
                        } else {
                            await sleep(5);
                        }
                        count++;
                        return await trxChecker();
                    } else {
                        console.log(newHash, 'newHash')
                        return newHash;
                    }
                } catch (error) {
                    console.log(error, 'during trx checker');
                    await sleep(5);
                    return await trxChecker();
                }
            };

            try {
                await jettonWallet.sendTransfer(
                    {
                        send: async (args: SenderArguments) => {
                            await tonConnectUI.sendTransaction({
                                messages: [
                                    {
                                        address: args.to.toString(),
                                        amount: args.value.toString(),
                                        payload: args.body?.toBoc()?.toString('base64')
                                    }
                                ],
                                validUntil: Date.now() + 5 * 60 * 1000 // 5 minutes for user to approve
                            });
                        },
                        address: walletAddress
                    },
                    {
                        fwdAmount: 1n,
                        comment: String(new Date().valueOf()),
                        jettonAmount: BigInt(amount),
                        toAddress: INVOICE_WALLET_ADDRESS,
                        value: JETTON_TRANSFER_GAS_FEES
                    }
                );
                return await trxChecker();
            } catch (error) {
                // User rejects the action in the wallet
                console.log(error, 'during the payment');

                if (String(error).includes('Transaction was not sent')) {
                    console.log('Transaction was not sent');
                    throw new Error('Transaction was not sent');
                } else if (String(error).includes('User rejects the action in the wallet')) {
                    console.log('User rejects the action in the wallet');
                    throw new Error('User rejects the action in the wallet');
                } else {
                    return await trxChecker();
                }
            }
        }
    };
};