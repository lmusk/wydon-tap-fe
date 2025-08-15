import { FC } from 'react';
import clsx from 'clsx';
import Timer from '@/components/Timer';
import { IFlashItem } from '@/types/flash';
import { useTranslation } from 'react-i18next';
import { formatDate } from '@/utils/formatTypes';

type IProps = {
    data: IFlashItem;
};

const HeaderTimer: FC<IProps> = ({ data }) => {
    const { t } = useTranslation();

    return (
        <div className={clsx('flex items-end justify-between w-full py-1 px-3 rounded-lg bg-[#dcdcdc] z-20')}>
            <div className={'flex flex-col items-start'}>
                <span className={'text-tiny text-[#515151]'}>
                    {new Date().valueOf() / 1000 > data.startdate ? t('started') : t('startAt')}
                </span>
                <span className={'text-base font-medium'}>{formatDate(new Date(data.startdate * 1000))}
                </span>
            </div>
            <Timer data={data} />
            <div className={'flex flex-col items-start'}>
                <span className={'text-tiny opacity-50'}>{t('ended')}</span>
                <span className={'text-base font-medium'}>
                {formatDate(new Date(data.enddate * 1000))}
                </span>
            </div>
        </div>
    );
};

export default HeaderTimer;
