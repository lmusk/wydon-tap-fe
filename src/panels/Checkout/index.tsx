import { FC, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import TelegramBackButton from '@/components/TelegramBackButton/TelegramBackButton';
import PageWrapper from '@/layout/PageWrapper';
import { ROUTE_FLASHES } from '@/routes';
import { getActiveFlash, getBuyTicketCount } from '@/store/flash.selectors';
import { useAppSelector } from '@/store/hooks';
import PaymentMethod from './components/PaymentMethod';
import Timer from './components/Timer';

const Checkout: FC = () => {
    const activeFlash = useAppSelector(getActiveFlash);
    const buyTicketCount = useAppSelector(getBuyTicketCount);
    const natigate = useNavigate();
    const {t} = useTranslation();

    const [expireTime, setExpireTime] = useState<boolean>(false);

    useEffect(() => {
        if (!activeFlash) {
            natigate(ROUTE_FLASHES);
        }
    }, [activeFlash]);

    return (
        <>
            <TelegramBackButton />
            {activeFlash ? (
                <PageWrapper
                    title={t('checkout')}
                    topContent={<Timer setExpireTime={setExpireTime} />}
                    className="flex flex-col w-full h-screen gap-5"
                    scrollable
                >
                    <PaymentMethod flash={activeFlash} count={buyTicketCount} expireTime={expireTime} />
                </PageWrapper>
            ) : (
                <></>
            )}
        </>
    );
};

export default Checkout;
