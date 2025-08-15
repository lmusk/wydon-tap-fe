import { FC, useEffect, useState } from 'react';
import Panel from '@components/Panel/Panel';
import Placeholder from '@components/Placeholder/Placeholder';
import Spacing from '@components/Spacing/Spacing';
// import TelegramBackButton from '@components/TelegramBackButton/TelegramBackButton';
import { fetchData } from '@utils/api';
import RefRanking from './ref-ranking';
import WeeklyticketRanking from './weekly-ticket-ranking';
import './Leaderboard.css';
import { t } from 'i18next';
import { Skeleton } from '@nextui-org/react';
import CellContainer from '@/components/CellContainer/CellContainer';

// -----------------------------------------------------------------------------

const Leaderboard: FC = () => {
    const [topUserByBuyTicket, setTopUserByBuyTicket] = useState<any>(null);
    const [usersFriends, setUsersFriends] = useState<any>(null);
    const [fieldsLoading, setFieldsLoading] = useState(true);

    useEffect(() => {
        fetch().then();
    }, []);

    const fetch = async () => {
        const response = await fetchData('/leaderboard/get');

        if (response.error) {
            return null;
        }

        setTopUserByBuyTicket(response.result['topUserByBuyTicket']);
        setUsersFriends(response.result['topUsersByInvitedFriends']);
        setFieldsLoading(false);
    };

    return (
        <Panel>
            {/* <TelegramBackButton /> */}
            <Placeholder title={t('leaderBoard')} />
            {fieldsLoading ? (
                <div className="w-full flex flex-col items-center">
                    <Skeleton className="w-[80%] mt-10 h-[150px] rounded-[16px]" />
                    <CellContainer padding="36px 20px">
                        <div className='w-full flex flex-col gap-3'>
                        {[...Array(7)].map((_, index) => (
                            <Skeleton key={index} className="w-full h-[48px] rounded-lg" />
                        ))}
                        </div>
                    </CellContainer>
                </div>
            ) : (
                <>
                    <Spacing size={20} />
                    <WeeklyticketRanking fieldsLoading={fieldsLoading} winners={topUserByBuyTicket} />

                    <Spacing size={32} />
                    <RefRanking fieldsLoading={fieldsLoading} usersFriends={usersFriends} />
                </>
            )}
        </Panel>
    );
};

export default Leaderboard;
