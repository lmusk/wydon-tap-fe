import { FC } from 'react';
import {
    getDailyEnergySelector,
    getGoldPerClickSelector,
    getGoldSelector,
    getRechargingEnergyPerSecondSelector
} from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';
import ScoreBarItem from '@components/ScoreBarItem/ScoreBarItem';
import Spacing from '@components/Spacing/Spacing';
import { formatNumberWithSpaces } from '@utils/mathUtils';
import BoostInfoColumn from '../BoostInfoColumn/BoostInfoColumn';
import './MyBoosts.css';
import { useTranslation } from 'react-i18next';

interface MyBoostsProps {
    boosts: any;
}

const MyBoosts: FC<MyBoostsProps> = ({ boosts }) => {
    const { t } = useTranslation();
    const gold = useAppSelector(getGoldSelector);
    const goldPerClick = useAppSelector(getGoldPerClickSelector);
    const dailyEnergy = useAppSelector(getDailyEnergySelector);
    const rechargingEnergyPerSecond = useAppSelector(getRechargingEnergyPerSecondSelector);

    const getBoost = (id: string) => {
        const result = boosts.filter((boost: any) => boost.id === id);
        return result[0] ?? null;
    };

    return (
        <div className="MyBoosts--container">
            {gold !== null && (
                <>
                    <div className="MyBoosts--info">
                        <BoostInfoColumn
                            imagePath="/images/svg/finger_1.svg"
                            title={`${goldPerClick} taps`}
                            text={`${getBoost('multiclick').level} ${t('level')}`}
                        />

                        <BoostInfoColumn
                            imagePath="/images/svg/lightning.svg"
                            title={formatNumberWithSpaces(dailyEnergy ?? 0)}
                            text={`${getBoost('energy').level} ${t('level')}`}
                        />

                        <BoostInfoColumn
                            imagePath="/images/svg/watch.svg"
                            title={`${rechargingEnergyPerSecond} / s`}
                            text={`${getBoost('recharging').level} ${t('level')}`}
                        />
                    </div>

                    <Spacing size={30} />

                    <div className="MyBoosts--total">
                        <ScoreBarItem
                            text={formatNumberWithSpaces(gold)}
                            imagePath="/images/coins/points.png"
                            align="left"
                        />

                        <Spacing size={5} />
                        <p className="MyBoosts--total--description">{t('yourTotalTaps')}</p>
                    </div>
                </>
            )}
        </div>
    );
};

export default MyBoosts;
