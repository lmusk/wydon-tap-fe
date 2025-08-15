import { FC } from 'react';
import Img from '@/components/Img/Img';
import ProgressBar from '@/components/ProgressBar';
import { getGoldSelector } from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';

import { formatNumberWithSpaces } from '@/utils/formatTypes';
import { useTranslation } from 'react-i18next';
import { t } from 'i18next';

type IProps = {
    level: number;
    nextGold: number;
    currentGold: number;
    firstname: string;
    secondname: string;
};

const LevelCard: FC<IProps> = ({ level, currentGold, nextGold, firstname, secondname }) => {
    const gold = useAppSelector(getGoldSelector);
    return (
        <div className="flex flex-row items-center justify-between w-full gap-3 p-5 bg-gray-100 rounded-2xl">
            <div className="flex flex-col gap-2.5 flex-1">
                <div className="flex flex-row items-center gap-2.5 font-bold">
                    <Img
                        src={'/images/coins/rocket_coin_front_400x400.png'}
                        alt="level-1"
                        className="w-[30px] h-[30px]"
                    />
                    <span>{formatNumberWithSpaces(gold || 0)}</span>
                </div>
                <span className="text-2xl font-normal">{`${t('level')} ${level}`}</span>
                <div className="flex flex-col gap-1.5">
                    <ProgressBar className="w-full h-[5px]" progress={(gold || 0) / nextGold} />
                    <span className="font-normal text-[10px]">
                        {formatNumberWithSpaces(currentGold)} / {formatNumberWithSpaces(nextGold)}
                    </span>
                </div>
            </div>
            <div className="w-[1px] h-full bg-gray-300" />
            <div className="flex flex-col items-center flex-1 gap-1.5 text-center">
                <span className="text-base font-medium text-gray-400">{firstname}</span>
                <span className="text-sm font-normal text-center">{secondname}</span>
            </div>
        </div>
    );
};

export default LevelCard;
