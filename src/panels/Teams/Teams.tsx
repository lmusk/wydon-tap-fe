import { FC, useEffect, useState } from 'react';
import { Button, Skeleton } from '@nextui-org/react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ROUTE_CREATE_TEAM, ROUTE_HOME, ROUTE_TEAM } from '@/routes';
import { getTeamSelector } from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';
import Icon16Chevron from '@assets/icons/Icon16Chevron';
import BottomLayout from '@components/BottomLayout/BottomLayout';
import Cell from '@components/Cell/Cell';
import CellContainer from '@components/CellContainer/CellContainer';
import Div from '@components/Div/Div';
import IconText from '@components/IconText/IconText';
import Img from '@components/Img/Img';
import LetterAvatar from '@components/LetterAvatar/LetterAvatar';
import Panel from '@components/Panel/Panel';
import Placeholder from '@components/Placeholder/Placeholder';
import Spacing from '@components/Spacing/Spacing';
import TelegramBackButton from '@components/TelegramBackButton/TelegramBackButton';
import { fetchData, getImageUrl } from '@utils/api';
import { formatNumberShort } from '@utils/mathUtils';

const Teams: FC = () => {
    const [teams, setTeams] = useState<any>(null);
    const [teamsLoading, setTeamsLoading] = useState(false);

    const navigate = useNavigate();

    const myTeam = useAppSelector(getTeamSelector);
    const { t } = useTranslation();

    const fetchTeams = async () => {
        if (myTeam !== null && myTeam !== 'no') {
            navigate(ROUTE_HOME, { replace: true });
            return;
        }

        setTeamsLoading(true);

        const response = await fetchData('/teams/get');
        if (response.error) {
            return;
        }
        setTeams(response.result);
        setTeamsLoading(false);
    };

    useEffect(() => {
        fetchTeams().then();
        // eslint-disable-next-line
    }, []);

    return (
        <Panel>
            <TelegramBackButton />

            <Placeholder title={t('teamJoinTitle')}>
                <Img src="/images/emoji/discoshar.png" width={100} height={100} />
            </Placeholder>

            <Spacing size={32} />

            <CellContainer>
                {teamsLoading && (
                    <>
                        <Skeleton
                            style={{
                                width: '100%',
                                height: 48,
                                borderRadius: 16
                            }}
                        />
                        <Skeleton
                            style={{
                                width: '100%',
                                height: 48,
                                borderRadius: 16,
                                marginTop: 16
                            }}
                        />
                        <Skeleton
                            style={{
                                width: '100%',
                                height: 48,
                                borderRadius: 16,
                                marginTop: 16
                            }}
                        />
                    </>
                )}

                {!teamsLoading &&
                    teams !== null &&
                    teams.map((team: any, index: number) => (
                        <Cell
                            key={index}
                            //before={<Img src={getImageUrl(team.photo)} />}
                            before={
                                team.photo ? (
                                    <Img src={getImageUrl(team.photo)} />
                                ) : (
                                    <LetterAvatar width={48} height={48} />
                                )
                            }
                            after={<Icon16Chevron />}
                            title={team.name}
                            onClick={() => navigate(`${ROUTE_TEAM}/${team.id}`)}
                        >
                            <IconText
                                size="small"
                                imgPath="/images/coins/rocket_coin_back_36x36.png"
                                text={formatNumberShort(team.gold)}
                                textColor="var(--gray_light_color)"
                            />
                        </Cell>
                    ))}
            </CellContainer>

            <Spacing size={80} />

            <BottomLayout>
                <Div>
                    <Button size="lg" color="primary" onClick={() => navigate(ROUTE_CREATE_TEAM)} fullWidth>
                        {t('teamCreateNewButton')}
                    </Button>
                </Div>
                <Spacing />
            </BottomLayout>
        </Panel>
    );
};

export default Teams;
