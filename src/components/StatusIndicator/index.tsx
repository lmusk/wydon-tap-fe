import { FC } from 'react';
import clsx from 'clsx';
import { IFlashItem } from '@/types/flash';
import { t } from 'i18next';

interface StatusIndicatorProps {
    data: IFlashItem;
    className?: string;
}

const StatusIndicator: FC<StatusIndicatorProps> = ({ data, className }) => {
    return (
        <div
            className={clsx(className, {
                'flex flex-row font-bold gap-2 items-center text-xs': true
            })}
        >
            <div
                className={clsx({
                    'w-2 h-2 rounded-full' : true,
                    'bg-green-500 shadow-green-500 shadow-md': data.openstatus === 'open',
                    'bg-red-500 shadow-red-500 shadow-md': data.openstatus === 'end'
                })}
            ></div>
            {data.openstatus === 'open' ? t('active') : t('ended')}
        </div>
    );
};

export default StatusIndicator;
