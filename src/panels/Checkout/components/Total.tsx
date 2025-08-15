import { formatDecimal } from '@/utils/formatTypes';
import { t } from 'i18next';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';

type IProps = {
    discount: number | null;
    activeDiscount: boolean;
    activeFreeticket: number;
    totalAmount: number;
    estprice: number;
    realAmount: number;
};

const Total: FC<IProps> = ({ activeFreeticket, activeDiscount, totalAmount, estprice, discount, realAmount }) => {
    const {t} = useTranslation();
    return (
        <div className="flex flex-row justify-end">
            <div className="flex flex-col items-end">
                <div className="flex flex-row items-center gap-[8px]">
                    <span>{t('total')}</span>
                    <span
                        className={`text-lg font-bold ${activeFreeticket > 0 || activeDiscount ? 'line-through opacity-50' : 'opacity-100'}`}
                    >
                        $ {formatDecimal(totalAmount)}
                    </span>
                </div>
                {activeFreeticket > 0 && (
                    <>
                        <span className="text-sm opacity-50">{`-${activeFreeticket} ${t('freeTicket')}`}</span>
                    </>
                )}
                {activeDiscount && (
                    <span className="text-sm opacity-50">
                        - $ {activeDiscount ? ((discount || 0) * estprice) / 100 : 0}
                    </span>
                )}
                {activeFreeticket > 0 || activeDiscount ? (
                    <span className="text-lg font-bold">$ {formatDecimal(realAmount)}</span>
                ) : (
                    <></>
                )}
            </div>
        </div>
    );
};

export default Total;
