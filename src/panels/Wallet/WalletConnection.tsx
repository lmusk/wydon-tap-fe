import { FC } from 'react';
import EmptyWallet from '@/assets/icons/empty-wallet.svg';
import Button from '@/components/Button';
import { useTonConnect } from '@/hooks/useTonConnect';
import { separateTonAddress } from '@/utils/ton';
import { t } from 'i18next';

const WalletConnection: FC = () => {
    return (
            <div className="flex flex-col items-center w-full gap-8 p-10 bg-white rounded-2xl">
                <WalletConnectionBody />
            </div>
    );
};

const WalletConnectionBody: FC = () => {
    const { walletAddress, connected, tonConnectUI, userAddress } = useTonConnect();

    if (!connected || !walletAddress) {
        return (
            <>
                <span className="opacity-50 text-tiny">{t('connectYouTonWallet')}</span>
                <Button className="w-full bg-blue-400" onClick={() => tonConnectUI.openModal()}>
                    {t('connect')}
                </Button>
            </>
        );
    }

    return (
        <>
            <span className="text-green-800">{separateTonAddress(userAddress)}</span>
            <div className="flex flex-col items-center w-full gap-2">
                <div className="flex flex-row items-center justify-center w-full gap-2 p-2 text-green-800 bg-green-200 rounded-full">
                    <span className="text-green-800">{t('tonWalletConnected')}</span>
                    <EmptyWallet className="w-6 h-6" />
                </div>
                <Button className="w-full" variant="secondary" onClick={() => tonConnectUI.disconnect()}>
                    {t('disconnect')}
                </Button>
            </div>
        </>
    );
};

export default WalletConnection;
