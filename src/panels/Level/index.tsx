import { FC, useEffect, useState } from 'react';
import Img from '@/components/Img/Img';
import { getLevelSelector, getScreenMode } from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';
import TelegramBackButton from '@components/TelegramBackButton/TelegramBackButton';
import { convertLevelIdToLevel } from '@utils/levelsUtils';
import LevelCard from './cards/LevelCard';
import RewardCard from './cards/RewardCard';

const LevelPage: FC = () => {
    const level = useAppSelector(getLevelSelector);

    const [firstname, setFirst] = useState<string>('');
    const [secondname, setSecond] = useState<string>('');
    const [nextGold, setNextGold] = useState<number>(1);
    const [currentGold, setCurrentGold] = useState<number>(1);
    const [icon, setIcon] = useState<number>(1);
    const screenMode = useAppSelector(getScreenMode);

    useEffect(() => {
        const levelBase = (level || 1) % 20;
        const levelNum = levelBase ? levelBase : 20;
        const levelData = convertLevelIdToLevel(levelNum);
        let firstname = '';
        let secondname = '';
        const nameObj = levelData.name.split(' ');
        if (nameObj.length > 2) {
            firstname = `${nameObj[0]} ${nameObj[1]}`;
            secondname = levelData.name.split(`${firstname} `)[1];
        } else {
            firstname = nameObj[0];
            secondname = nameObj[1];
        }
        setFirst(firstname);
        setSecond(secondname);
        setCurrentGold(((level || 1) - 1) * 150e3);
        setNextGold((level || 1) * 150e3);
        setIcon(Number(levelData.icon));
    }, [level]);

    return (
        <>
            <TelegramBackButton />
            <div
                className={
                    `flex flex-col h-[calc(100vh-280px)] bg-gradient-to-b from-[#08121D00] to-[#9BCAFF80] relative z-0 ${screenMode && 'pt-[72px]'}`
                }
            >
                <div className={'p-5 flex flex-col items-center w-full h-full gap-5'}>
                    <h1 className={'text-4xl text-center font-normal'}>
                        {firstname}&nbsp;{secondname}
                    </h1>
                    <Img
                        src={`/images/levels/new-levels/${icon}.png`}
                        className={'w-full h-full max-w-[350px] object-contain'}
                    />
                </div>
            </div>
            <div
                className={
                    'absolute bottom-0 w-full h-[300px] flex rounded-t-2xl overflow-hidden flex-col gap-5 p-5 bg-white'
                }
            >
                <LevelCard
                    level={level || 1}
                    currentGold={currentGold}
                    nextGold={nextGold}
                    firstname={firstname}
                    secondname={secondname}
                />
                <RewardCard />
            </div>
        </>
    );
};

export default LevelPage;
