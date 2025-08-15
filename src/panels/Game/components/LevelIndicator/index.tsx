import { FC } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import Img from '@/components/Img/Img';
import IndicatorButton from '@/components/IndicatorButton';
import LevelIcon from '@/components/LevelIcon';

import { ROUTE_LEVEL } from '@/routes';
import { getAutoclickEndTimeSelector, getGoldSelector, getLevelSelector } from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';
import { getUnixTime } from '@utils/utils';

import { formatNumberWithSpaces, formatTimeLeftString } from '@/utils/formatTypes';
import styles from './styles.module.scss';
import { t } from 'i18next';

interface Props {
    className?: string;
}

const LevelIndicator: FC<Props> = ({ className }) => {
    const gold = useAppSelector(getGoldSelector);
    const level = useAppSelector(getLevelSelector);
    const autoclickEndTime = useAppSelector(getAutoclickEndTimeSelector);

    return (
        <div className="w-full">
            <div
                className={clsx(
                    styles['level-indicator'],
                    'flex flex-row items-center justify-between w-full',
                    className
                )}
            >
                <IndicatorButton
                    icon={<Img src="/images/coins/points.png" />}
                    label={gold ? formatNumberWithSpaces(gold) : 0}
                    iconDirection="left"
                />
                <Link to={ROUTE_LEVEL} className={'contents'}>
                    <IndicatorButton
                        icon={<LevelIcon level={level || 1} />}
                        label={`${t('level')} ${level}`}
                        iconDirection="right"
                    />
                </Link>
            </div>
            {autoclickEndTime && autoclickEndTime > getUnixTime() && (
                <div
                    className={clsx(
                        styles['level-indicator'],
                        'flex flex-row items-center justify-between w-full mt-5',
                        className
                    )}
                >
                    <IndicatorButton
                        icon={<Img src={`/images/svg/robot.svg`} />}
                        label={`- ${formatTimeLeftString(autoclickEndTime - getUnixTime())}`}
                        iconDirection="left"
                    />
                </div>
            )}
        </div>
    );
};

export default LevelIndicator;
