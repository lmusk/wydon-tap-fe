import { FC } from 'react';
import clsx from 'clsx';
import BatteryIcon from '@/assets/icons/battery-charging.svg';
import ProgressBar from '@/components/ProgressBar';
import { getDailyEnergySelector, getEnergyLeftSelector } from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';
import { formatNumberWithSpaces } from '@/utils/formatTypes';

interface Props {
    className?: string;
}

const TapIndicator: FC<Props> = ({ className }) => {
    const energyLeft = useAppSelector(getEnergyLeftSelector);
    const dailyEnergy = useAppSelector(getDailyEnergySelector);
    return (
        <div className={clsx('flex flex-col items-center w-full gap-1 text-lg', className)}>
            <div className={'flex flex-row items-center gap-2'}>
                <BatteryIcon className="w-6 h-6" />
                <span className='font-medium text-xl'>
                    {formatNumberWithSpaces(energyLeft || 0)} / {formatNumberWithSpaces(dailyEnergy || 0)}
                </span>
            </div>
            <ProgressBar progress={(energyLeft || 1) / (dailyEnergy || 1)} />
        </div>
    );
};

export default TapIndicator;
