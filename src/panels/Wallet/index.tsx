import { FC } from 'react';
import Discount from '@/assets/icons/discount.svg';
import TicketExpired from '@/assets/icons/ticket-expired.svg';
import Img from '@/components/Img/Img';
import PageWrapper from '@/layout/PageWrapper';
import { getDiscountSelector, getFreeticketSelector, getWptsSelector } from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';
import { formatNumberWithSpaces } from '@/utils/mathUtils';
import WalletConnection from './WalletConnection';
import { useTranslation } from 'react-i18next';
// import TelegramBackButton from '@components/TelegramBackButton/TelegramBackButton';

const Wallet: FC = () => {
    const { t } = useTranslation();
    const freeticket = useAppSelector(getFreeticketSelector);
    const discount = useAppSelector(getDiscountSelector);
    const wpts = useAppSelector(getWptsSelector);

    return (
        <PageWrapper title={t('wallet')}>
            {/* <TelegramBackButton /> */}
            <div className="flex flex-col items-center justify-around w-full h-full">
                <WalletConnection />
                <div className="flex flex-col items-center w-full gap-2 p-5 bg-white/50 rounded-2xl">
                    <div className="flex flex-col w-full gap-1 p-3 bg-white rounded-3xl">
                        <span className="opacity-50 text-tiny">{t('myFreeTickets')}</span>
                        <div className="flex flex-row items-end justify-between w-full">
                            <div className="flex flex-row items-center gap-1">
                                <TicketExpired className="w-8 h-8" />
                                <span className="font-semibold text-tiny">X{freeticket || 0}</span>
                            </div>
                            <span className="font-semibold">{t('freeTicket')}</span>
                        </div>
                    </div>
                    <div className="flex flex-col w-full gap-1 p-3 bg-white rounded-3xl">
                        <span className="opacity-50 text-tiny">{t('myDiscount')}</span>
                        <div className="flex flex-row items-end justify-between w-full">
                            <Discount className="w-8 h-8" />
                            <span className="font-semibold">{discount}%</span>
                        </div>
                    </div>
                    <div className="flex flex-col w-full gap-1 p-3 bg-white rounded-3xl">
                        <span className="opacity-50 text-tiny">{t('myWPTS')}</span>
                        <div className="flex flex-row items-end justify-between w-full">
                            <Img src="/images/coins/wydon.png" className="w-8 h-8" />
                            <span className="font-semibold">{wpts ? formatNumberWithSpaces(wpts) : 0}</span>
                        </div>
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
};

export default Wallet;
