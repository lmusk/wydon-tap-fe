import { FC, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getTeamSelector } from '@/store/app.selectors';
import { appActions } from '@/store/app.slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { TeamType } from '@/store/types';
import Cell from '@components/Cell/Cell';
import CellContainer from '@components/CellContainer/CellContainer';
import IconText from '@components/IconText/IconText';
import Img from '@components/Img/Img';
import LetterAvatar from '@components/LetterAvatar/LetterAvatar';
import Panel from '@components/Panel/Panel';
import Spacing from '@components/Spacing/Spacing';
import TelegramBackButton from '@components/TelegramBackButton/TelegramBackButton';
import { fetchData, getImageUrl, getTelegramImageUrl } from '@utils/api';
import { formatNumberWithSpaces } from '@utils/mathUtils';
import TeamHeader from './components/TeamHeader/TeamHeader';
import TeamInfo from './components/TeamInfo/TeamInfo';

const Team: FC = () => {
    const [loading, setLoading] = useState(false);
    const [team, setTeam] = useState<TeamType | null>(null);

    const dispatch = useAppDispatch();
    const myTeam = useAppSelector(getTeamSelector);

    const { id } = useParams();

    useEffect(() => {
        fetch().then();
    }, []);

    const fetch = async () => {
        if (myTeam && myTeam !== 'no') {
            setTeam(myTeam);
            return;
        }

        if (!id) return;

        await fetchTeam(parseInt(id, 10));
    };

    const fetchTeam = async (teamId: number) => {
        setLoading(true);

        const response = await fetchData('/team/get', { id: teamId });

        if (response.error) {
            return;
        }

        setTeam(response.result);
        setLoading(false);

        return response.result;
    };

    const onJoin = async () => {
        if (team === null) {
            return;
        }

        const data = await fetchTeam(team.id);
        dispatch(appActions.setTeam(data));
    };

    const onLeave = async () => {
        if (team === null) {
            return;
        }

        await fetchTeam(team.id);
        dispatch(appActions.setTeam('no'));
    };

    return (
        <Panel>
            <TelegramBackButton />

            {loading && 'loading'}

            {!loading && team && (
                <>
                    <TeamHeader
                        image={
                            team.image ? (
                                <Img src={getImageUrl(team.image)} width={100} height={100} radius={24} />
                            ) : (
                                <LetterAvatar width={100} height={100} />
                            )
                        }
                        name={team.name}
                        link={team.link}
                    />

                    <Spacing size={32} />

                    <TeamInfo
                        id={team.id}
                        gold={team.gold}
                        players={team.usersCount}
                        role={team.role}
                        onJoin={onJoin}
                        onLeave={onLeave}
                    />

                    <Spacing size={16} />

                    <CellContainer>
                        {team.topUsers.map((user, index) => (
                            <Cell key={index} before={<Img src={getTelegramImageUrl(user.image)} />} title={user.name}>
                                <IconText
                                    size="small"
                                    imgPath="/images/coins/rocket_coin_back_36x36.png"
                                    text={formatNumberWithSpaces(user.gold)}
                                    textColor="var(--gray_light_color)"
                                />
                            </Cell>
                        ))}
                    </CellContainer>
                </>
            )}
        </Panel>
    );
};

export default Team;
