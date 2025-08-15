import { FC } from 'react';
import { Switch } from '@nextui-org/react';
import FreeTicketIcon from '@/assets/icons/free-ticket.png';
import DiscountIcon from '@/assets/icons/ticket-discount.svg';
import CounterButton from '@/components/CounterButton';
import Img from '@/components/Img/Img';
import { IFlashItem } from '@/types/flash';
import { t } from 'i18next';
import { formatDecimal } from '@/utils/formatTypes';

type IProps = {
    discount: number | null;
    freeticket: number | null;
    count: number;
    flash: IFlashItem;
    activeFreeticket: number;
    activeDiscount: boolean;
    setActiveDiscount: (v: boolean) => void;
    setActiveFreeticket: (v: number) => void;
};

const Discount: FC<IProps> = ({
    flash,
    discount,
    freeticket,
    count,
    activeFreeticket,
    setActiveFreeticket,
    activeDiscount,
    setActiveDiscount
}) => {
    return (
        <>
            <div className="flex flex-col gap-2.5">
                <span className="text-base font-normal opacity-50">{t('freeTicket')}</span>
                <div className="flex items-center justify-between gap-2.5">
                    <div className="flex flex-row items-center gap-2">
                        <Img src={FreeTicketIcon} className="w-[30px]" />
                        <span className="text-[14px] font-semibold leading-[17.07px]">x {freeticket}</span>
                    </div>
                    <div className="flex flex-row items-center gap-[5px] w-[89px] h-[25px]">
                        <CounterButton
                            defaultValue={activeFreeticket}
                            maxValue={(freeticket || 0) > count ? count : freeticket || 0}
                            minValue={0}
                            onChange={(v) => setActiveFreeticket(v)}
                        />
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-2.5">
                <span className="text-base font-normal opacity-50">{t('myDiscount')}</span>
                <div className="flex items-center justify-between gap-2.5">
                    <div className="flex flex-row items-start gap-2">
                        <DiscountIcon className="w-[30px] h-[30px]" />
                        <div className="flex flex-col items-start pt-[7px]">
                            <span className="text-[14px] font-semibold leading-[17.07px]">{discount}%</span>
                            <span className="text-[10px] font-medium leading-[12.19px]">
                                -{formatDecimal((flash.estprice * (discount || 0)) / 100)} $
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-row items-center gap-2">
                        <Switch
                            defaultSelected={activeDiscount}
                            onClick={() => setActiveDiscount(!activeDiscount)}
                            classNames={{
                                wrapper: 'bg-gray-400'
                            }}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Discount;
