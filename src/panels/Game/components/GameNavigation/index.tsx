import { FC, useEffect, useState } from 'react';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';
import BoostsIcon from '@/assets/icons/magic-star.svg';
import FriendsIcon from '@/assets/icons/profile-add.svg';
import TaskIcon from '@/assets/icons/task.svg';
import IndicatorButton from '@/components/IndicatorButton';
import LevelIcon from '@/components/LevelIcon';
import TabBar from '@/components/TabBar';
import { ROUTE_BOOSTS, ROUTE_FRIENDS, ROUTE_TASKS } from '@/routes';
import { getLevelSelector } from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';
import styles from './styles.module.scss';
import { useTranslation } from 'react-i18next';

interface Props {
    className?: string;
}

const GameNavigation: FC<Props> = ({ className }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const level = useAppSelector(getLevelSelector);

    const [lang, setLang] = useState('en');
    useEffect(() => {
        const lang = localStorage.getItem('lang');
        setLang(lang || 'en');
    }, []);

    return (
        <div
            className={clsx(styles['game-navigation'], 'flex items-center justify-between flex-row w-full', className)}
        >
            <TabBar
                small
                className={clsx('justify-start gap-1 border-1 p-1 rounded-2xl')}
                tabs={[
                    {
                        icon: <BoostsIcon />,
                        fontProps: `${lang === 'ru' ? 'text-[0.55rem]' : 'text-xs'} font-semibold`,
                        name: `${t('boosts')}`,
                        classProps:'w-[80px]',
                        hasShadow: true,
                        onClick: () => {
                            navigate(ROUTE_BOOSTS);
                        }
                    },
                ]}
            />
            <IndicatorButton
                icon={<LevelIcon level={(level || 0) + 1} className="!w-[40px] !h-[40px] !p-0" />}
                label={t('nextLevel')}
                iconDirection="right"
                small
            />
        </div>
    );
};

export default GameNavigation;
