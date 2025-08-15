import { FC, useEffect, useState } from 'react';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';
import { getUserWallet } from '@/store/app.selectors';
import Button from '@/components/Button';
import CounterButton from '@/components/CounterButton';
import { ROUTE_CHECKOUT, ROUTE_WALLET } from '@/routes';
import { flashActions } from '@/store/flash.slice';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@/store/hooks';
import { IFlashItem } from '@/types/flash';
import { formatDecimal } from '@/utils/formatTypes';
import { useTonConnect } from '@/hooks/useTonConnect';

interface PriceSectionProps {
    className?: string;
    data: IFlashItem;
}

const PriceSection: FC<PriceSectionProps> = ({ className, data }) => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { connected } = useTonConnect();
    const [count, setCount] = useState(0);
    const [onBlur, setOnBlur] = useState(false);

    const buyTicket = () => {
        dispatch(flashActions.setActiveFlash(data));
        dispatch(flashActions.setBuyTicketCount(count));
        navigate(ROUTE_CHECKOUT);
    };

    const maxValue =
        data.buylimit - data.sold > 0
            ? data.available > data.buylimit - data.sold
                ? data.buylimit - data.sold
                : data.available
            : 0;

    useEffect(() => {
        if (onBlur) {
            const specialContent = document.getElementById('page-wrapper');
            if (specialContent) {
                specialContent.scrollTo({
                    top: document.documentElement.scrollHeight,
                    behavior: 'smooth' // This makes the scroll smooth
                });
            }
        }
    }, [onBlur])

    return (
        <div className={clsx('flex flex-col gap-4', className)}>
            <div className={'flex flex-col gap-1 items-start px-3'}>
                <span className={'text-sm opacity-50'}>{t('ticketPrice')}</span>
                <div className={'flex justify-between items-center w-full'}>
                    <div className={'flex flex-row gap-2 items-end font-semibold'}>
                        <span className={'text-[19px]'}>$ {formatDecimal(Number(data.estprice))}</span>
                    </div>
                    <CounterButton
                        defaultValue={count}
                        maxValue={maxValue}
                        minValue={0}
                        error='reachedMaxLimit'
                        onChange={(e) => setCount(e)}
                        isFlash={true}
                        setOnBlur={setOnBlur}
                    />
                </div>
            </div>
            {connected ? (
                <>
                    {data.unsold > 0 ? (
                        <>
                            {count > 0 ? (
                                <Button onClick={() => buyTicket()}>
                                    <div className={'flex flex-row justify-between items-center w-full'}>
                                        <span className={'text-white'}>{t('buyTicketFor')}</span>
                                        <span className={'text-white'}>$ {(count * data.estprice).toFixed(2)}</span>
                                    </div>
                                </Button>
                            ) : (
                                <Button disabled>
                                    <div className={'flex flex-row justify-center items-center w-full'}>
                                        <span className={'text-white'}>{t('IncreaseTicket')}</span>
                                        {/* <span className={'text-white'}>$ {(count * data.estprice).toFixed(2)}</span> */}
                                    </div>
                                </Button>
                            )}
                        </>
                    ) : (
                        <Button disabled>
                            <div className={'flex flex-row justify-center items-center w-full'}>
                                <span className={'text-white'}>{t('SOLD OUT')}</span>
                            </div>
                        </Button>
                    )}
                </>
            ) : (
                <Button onClick={() => navigate(ROUTE_WALLET)}>
                    <div className={'flex flex-row justify-center items-center w-full'}>
                        <span className={'text-white'}>{t('connectWalletWin')}</span>
                    </div>
                </Button>
            )}
        </div>
    );
};

export default PriceSection;
