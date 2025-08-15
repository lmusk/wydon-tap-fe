import { FC, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@/components/Button';
import TelegramBackButton from '@/components/TelegramBackButton/TelegramBackButton';
import PageWrapper from '@/layout/PageWrapper';
import { ROUTE_FLASHES, ROUTE_HOME, ROUTE_MY_TICKETS } from '@/routes';
import { getCheckout } from '@/store/flash.selectors';
import { useAppSelector } from '@/store/hooks';
import Receipt from '../components/Receipt';
import { separateTonAddress } from '@/utils/ton';
import { formatDateString } from '@/utils/formatTypes';
import { t } from 'i18next';

const CheckoutSuccess: FC = () => {
    const checkout = useAppSelector(getCheckout);
    console.log("Checkout:", checkout);

    const natigate = useNavigate();

    useEffect(() => {
        if (!checkout) {
            natigate(ROUTE_FLASHES);
        }
    }, [checkout]);

    return (
        <PageWrapper title="Checkout" scrollable>
            <TelegramBackButton url={ROUTE_FLASHES} />
            <div className="flex flex-col items-center w-full gap-5">
                <Receipt state="success">
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-lg font-bold">{t('paymentSuccessAlert')}</span>
                        <span className="opacity-50">{t('paymentSuccessfully')}</span>
                    </div>

                    <div className="flex flex-col items-center gap-2 mt-24">
                        <span className="opacity-50">{t('totalPayment')}</span>
                        <span className="text-2xl font-bold">$ {checkout?.amount.toFixed(2)}</span>
                    </div>

                    <div className="flex flex-wrap justify-between gap-8 mt-5">
                        <div className="flex flex-col items-start gap-2">
                            <span className="opacity-50">{t('transactionID')}</span>
                            <span className="underline">
                                <a href={`https://tonviewer.com/transaction/${checkout?.tx}`} target="_blank">
                                    {separateTonAddress(checkout?.tx || '')}
                                </a>
                            </span>
                        </div>
                        <div className="flex flex-col items-start gap-2">
                            <span className="opacity-50">{t('paymentTime')}</span>
                            <span>{formatDateString(Number(checkout?.time || 0))}</span>
                        </div>
                        <div className="flex flex-col items-start gap-2">
                            <span className="opacity-50">{t('paymentMethod')}</span>
                            <span>{checkout?.type.toUpperCase()}</span>
                        </div>
                        <div className="flex flex-col items-start gap-2">
                            <span className="opacity-50">{t('ticketPurchased')}</span>
                            <span>{checkout?.count || 0}</span>
                        </div>
                    </div>
                </Receipt>
                <div className="flex flex-row w-full gap-2">
                    <Button className="w-full" onClick={() => natigate(ROUTE_HOME)}>
                        {t('backToGame')}
                    </Button>
                    <Button className="w-full" onClick={() => natigate(ROUTE_MY_TICKETS)}>
                        {t('myTickets')}
                    </Button>
                </div>
            </div>
        </PageWrapper>
    );
};

export default CheckoutSuccess;
