import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { isMobile } from 'react-device-detect';
import WalletIcon from '@/assets/icons/empty-wallet.svg';
import FlashIcon from '@/assets/icons/flash.svg';
import GameIcon from '@/assets/icons/gameboy.svg';
import TaskIcon from '@/assets/icons/task.svg';
import TicketsIcon from '@/assets/icons/ticket.svg';
import { ROUTE_FLASHES, ROUTE_HOME, ROUTE_TASKS, ROUTE_MY_TICKETS, ROUTE_WALLET } from '@/routes';
import TabBar from '@components/TabBar';
import { useAppSelector } from '@/store/hooks';
import { getHiddenMode } from '@/store/app.selectors';
import { getHasBadge } from '@/store/flash.selectors';
import { getTaskHasBadge } from '@/store/socket.selectors';
import styles from './styles.module.scss';

const NavBar: FC = () => {
    const { t } = useTranslation();
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const hasBadge = useAppSelector(getHasBadge);
    const taskHasBadge = useAppSelector(getTaskHasBadge);
    const hiddenMode = useAppSelector(getHiddenMode);

    return (
        <div className={`${styles['container']} ${hiddenMode && isMobile && 'hidden'}`}>
            <div className={styles['content']}>
                <TabBar
                    tabs={[
                        {
                            icon: <GameIcon />,
                            name: t('navBar.game'),
                            onClick: () => navigate(ROUTE_HOME),
                            fontProps: 'text-[8px] font-semibold',
                            isActive: pathname === ROUTE_HOME
                        },
                        {
                            icon: <TaskIcon />,
                            name: t('tasks'),
                            onClick: () => navigate(ROUTE_TASKS),
                            fontProps: 'text-[8px] font-semibold',
                            hasBadge: taskHasBadge,
                            isActive: pathname === ROUTE_TASKS
                        },
                        {
                            icon: <FlashIcon />,
                            name: t('navBar.flashes'),
                            onClick: () => navigate(ROUTE_FLASHES),
                            hasBadge: hasBadge,
                            fontProps: 'text-[8px] font-semibold',
                            isActive: pathname.includes(ROUTE_FLASHES)
                        },
                        {
                            icon: <TicketsIcon />,
                            name: t('navBar.myTickets'),
                            onClick: () => navigate(ROUTE_MY_TICKETS),
                            fontProps: 'text-[8px] font-semibold',
                            isActive: pathname === ROUTE_MY_TICKETS
                        },
                        {
                            icon: <WalletIcon />,
                            name: t('navBar.wallet'),
                            onClick: () => navigate(ROUTE_WALLET),
                            fontProps: 'text-[8px] font-semibold',
                            isActive: pathname === ROUTE_WALLET
                        }
                    ]}
                />
            </div>
        </div>
    );
};

export default NavBar;
