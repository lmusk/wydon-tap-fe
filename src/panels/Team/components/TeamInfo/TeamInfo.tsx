import { FC } from 'react';
import { Button } from '@nextui-org/react';
import copy from 'copy-text-to-clipboard';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { env } from '@/envs';
import { ROUTE_TEAM_SETTINGS } from '@/routes';
import tg from '@/telegram';
import IconText from '@components/IconText/IconText';
import { fetchData } from '@utils/api';
import { formatNumberShort, formatNumberWithSpaces } from '@utils/mathUtils';
import './TeamInfo.css';

interface TeamInfoProps {
    id: number;
    gold: number;
    players: number;
    role: 'guest' | 'member' | 'admin';
    onJoin: () => void;
    onLeave: () => void;
}

const TeamInfo: FC<TeamInfoProps> = ({ id, gold, players, role, onJoin, onLeave }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const join = async () => {
        const response = await fetchData('/team/join', { id });

        if (response.error) {
            return;
        }

        onJoin();
    };

    const leave = async () => {
        const response = await fetchData('/team/leave', { id });

        if (response.error) {
            return;
        }

        onLeave();
    };

    const invite = () => {
        const link = `${env.tgBotUrl}?start=t_${tg.initDataUnsafe.user?.id}_${id}`;
        copy(link);
    };

    return (
        <div className="TeamInfo--container">
            <div className="TeamInfo--info">
                <div className="TeamInfo--info--left">
                    <IconText
                        size="specialTeam"
                        imgPath="/images/coins/rocket_coin_back_100x100.png"
                        text={formatNumberShort(gold)}
                    />

                    <p className="TeamInfo--caption">{t('teamGold')}</p>
                </div>

                <div className="TeamInfo--separator" />

                <div className="TeamInfo--info--right">
                    <p className="TeamInfo--info--right--title">{formatNumberWithSpaces(players)}</p>
                    <p className="TeamInfo--caption">{t('teamPlayers')}</p>
                </div>
            </div>

            <div className="TeamInfo--actions">
                {role === 'guest' && (
                    <Button size="lg" onClick={join} color="primary" fullWidth>
                        {t('teamJoin')}
                    </Button>
                )}

                {role === 'member' && (
                    <Button size="lg" onClick={leave} color="secondary" fullWidth>
                        {t('teamLeave')}
                    </Button>
                )}

                {role === 'admin' && (
                    <Button size="lg" onClick={() => navigate(ROUTE_TEAM_SETTINGS)} color="secondary" fullWidth>
                        {t('teamSettings')}
                    </Button>
                )}

                {['member', 'admin'].includes(role) && (
                    <Button size="lg" onClick={invite} color="primary" fullWidth style={{ marginTop: 16 }}>
                        {t('teamInvite')}
                    </Button>
                )}
            </div>
        </div>
    );
};

export default TeamInfo;
