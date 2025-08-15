import { FC } from 'react';
import { Skeleton } from '@nextui-org/react';
import { useTranslation } from 'react-i18next';
import { getWptsSelector } from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';
import IconText from '@components/IconText/IconText';
import Spacing from '@components/Spacing/Spacing';
import { formatNumberWithSpaces } from '@utils/mathUtils';
import SwapCard from '../SwapCard/SwapCard';
import './GoldRocketSwap.css';

interface GoldRocketSwapProps {
    exchangeRate: null | number;
    changeRocketInputValue: (value: any) => void;
    rocketInputValue: string;
}

const GoldRocketSwap: FC<GoldRocketSwapProps> = ({ exchangeRate, changeRocketInputValue, rocketInputValue }) => {
    const { t } = useTranslation();

    const wpts = useAppSelector(getWptsSelector);

    return (
        <div className="GoldRocketSwap--container">
            <SwapCard
                onClick={() => document.getElementById('GoldRocketSwap--input')?.focus()}
                before={<IconText size="special" imgPath="/images/coins/usdt.png" text="USDT" />}
                beforeText={t('swapActionbarGet')}
                after={
                    <input
                        disabled={exchangeRate === null}
                        id="GoldRocketSwap--input"
                        type="number"
                        maxLength={5}
                        placeholder={t('swapActionbarCount')}
                        onChange={changeRocketInputValue}
                        value={rocketInputValue}
                    />
                }
            />

            <Spacing />

            <Skeleton
                isLoaded={wpts !== null}
                style={{
                    height: 85,
                    width: '100%',
                    borderRadius: 24
                }}
            >
                {wpts !== null && (
                    <SwapCard
                        beforeText={t('swapActionbarGive')}
                        afterText={`${t('balance')}: ${formatNumberWithSpaces(wpts)}`}
                        before={<IconText size="special" imgPath="/images/coins/wydon.png" text={'WPTS'} />}
                        after={
                            exchangeRate === null ? (
                                <Skeleton style={{ width: 100, height: 24, borderRadius: 16 }} />
                            ) : (
                                <p
                                    style={{
                                        color:
                                            Number(rocketInputValue) * exchangeRate > wpts
                                                ? 'var(--red_color)'
                                                : 'var(--white_color)'
                                    }}
                                >
                                    {formatNumberWithSpaces(Number(rocketInputValue) * exchangeRate)}
                                </p>
                            )
                        }
                    />
                )}
            </Skeleton>
        </div>
    );
};

export default GoldRocketSwap;
