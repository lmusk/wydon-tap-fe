import { FC, useEffect, useState } from 'react';
import { clsx } from 'clsx';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import Logo from '@/assets/logo/logo.svg';
import FriendsIcon from '@/assets/icons/profile-add.svg';
import LeaderboardIcon from '@assets/icons/profile-2user.svg'
import PageWrapper from '@/layout/PageWrapper';
import GameCard from '@/components/GameCard';
import TabBar from '@/components/TabBar';
import { ROUTE_LEADERBOARD, ROUTE_FRIENDS } from '@/routes';
import { Skeleton } from '@nextui-org/react';

const GamePage: FC = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 1000);
    }, [])
    return (
        <PageWrapper>
            <div className={`flex flex-col items-center justify-start w-full h-full`}>
                <div className="flex flex-col items-center relative w-full">
                    <Logo className="w-[190px]" />
                </div>
                <div className='flex flex-col gap-2 w-full py-4 items-center h-full justify-center overflow-auto'>
                    {loading ?
                        <>
                            <Skeleton className='h-[200px] min-h-[200px] w-full rounded-[30px]' />
                            <Skeleton className='h-[200px] min-h-[200px] w-full rounded-[30px]' />
                            <div className='flex bg-[#FFFFFF80] rounded-2xl w-full h-[63px] p-[5px] gap-2'>
                                <Skeleton className='w-full h-[53px] rounded-2xl' />
                                <Skeleton className='w-full h-[53px] rounded-2xl' />
                            </div>
                        </> :
                        <>
                            <GameCard img='./images/games/tap.png' link='/tab-game' name={t('WydonTap')} />
                            <GameCard img='./images/games/dash.png' link='/dash-game' name={t('WydonGalaxy')} />
                            <TabBar
                                small
                                className={clsx('justify-start gap-1 border-1 p-1 rounded-2xl w-full')}
                                tabs={[
                                    {
                                        icon: <LeaderboardIcon />,
                                        fontProps: 'text-xs font-semibold w-full',
                                        classProps: 'w-full',
                                        name: `${t('leaderBoard')}`,
                                        onClick: () => {
                                            navigate(ROUTE_LEADERBOARD);
                                        }
                                    },
                                    {
                                        icon: <FriendsIcon />,
                                        fontProps: 'text-xs font-semibold ',
                                        classProps: 'w-full',
                                        name: `${t('friends')}`,
                                        onClick: () => {
                                            navigate(ROUTE_FRIENDS);
                                        }
                                    }
                                ]}
                            />
                        </>
                    }
                </div>
            </div>
        </PageWrapper>
    );
};

export default GamePage;
