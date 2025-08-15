import { FC } from 'react';
import Button from '@/components/Button';
import TelegramBackButton from '@/components/TelegramBackButton/TelegramBackButton';
import PageWrapper from '@/layout/PageWrapper';
import { ROUTE_FLASHES } from '@/routes';
import Receipt from '../components/Receipt';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const CheckoutFailed: FC = () => {
    const { t } = useTranslation();
    const natigate = useNavigate();

    return (
        <PageWrapper title="Checkout" scrollable>
            <TelegramBackButton url={ROUTE_FLASHES} />
            <div className="flex flex-col items-center w-full gap-5">
                <Receipt state="failed">
                    <div className="flex flex-col items-center gap-2 py-10">
                        <span className="text-lg font-bold">{t('paymentDenied')}</span>
                        <span className="opacity-50">{t('paymentSuccess')}</span>
                    </div>
                </Receipt>

                <Button className="w-full" onClick={() => natigate(ROUTE_FLASHES)}>{t('backToFlashed')}</Button>
            </div>
        </PageWrapper>
    );
};

export default CheckoutFailed;
