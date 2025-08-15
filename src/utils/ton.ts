import { beginCell, Address, toNano, fromNano } from '@ton/core';
import { TonClient } from '@ton/ton';
import axios from 'axios';

import { env } from '../envs';

const USDTJettonMasterAddress = env.usdtContractAddress;

export const getUserUSDTWallet = async (address: string) => {
    const client = new TonClient({
        endpoint: env.tonApiEndpoint,
        apiKey: env.tonApiKey
    });

    const userAddressCell = beginCell().storeAddress(Address.parse(address)).endCell();
    const response = await client.runMethod(Address.parse(USDTJettonMasterAddress), 'get_wallet_address', [
        { type: 'slice', cell: userAddressCell }
    ]);
    return response.stack.readAddress();
};

export const separateTonAddress = (address: string) => `${address.slice(0, 4)}...${address.slice(-4)}`;

export const fetchTokenBalance = async (walletAddress: string, contractMasterAddress: string) => {
    try {
        const response = await axios.get(
            `https://tonapi.io/v2/accounts/${walletAddress}/jettons/${contractMasterAddress}`
        );

        if (response.data) {
            return Number(response.data.balance);
        } else {
            return 0;
        }
    } catch (error) {
        console.log(error, 'during the user token balance');
        return 0;
    }
};

export const fetchTonBalance = async (walletAddress: string) => {
    try {
        const response = await axios.get(`https://tonapi.io/v2/accounts/${walletAddress}`);
        if (!response.data) return 0;
        const tonBalance = response.data.balance;
        return Number(tonBalance);
    } catch (error) {
        console.log(error, ' during the user ton balance');
        return 0;
    }
};
