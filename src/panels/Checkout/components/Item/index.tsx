import { FC } from 'react';
import Img from '@/components/Img/Img';
import { IFlashItem } from '@/types/flash';
import { formatNumberWithfixed } from '@/utils/formatTypes';
import { t } from 'i18next';

type IProps = {
    flash: IFlashItem;
    count: number;
};

const Item: FC<IProps> = ({ flash, count }) => {
    return (
        <div className="flex flex-row items-center justify-between">
            <div className="flex flex-col min-w-[100px] gap-2.5">
                <span className="text-base font-semibold">{flash.id}</span>
                <span className='capitalize'>
                    {t('tickets')} {count} x $ {formatNumberWithfixed(flash.estprice)}
                </span>
            </div>
            <div className="flex items-center gap-2.5">
                <Img
                    src="/images/flash-bg-1.jpeg"
                    alt="Item"
                    className="max-w-[50px] max-h-[50px] aspect-square rounded-[10px] object-cover overflow-hidden"
                />
            </div>
        </div>
    );
};

export default Item;
