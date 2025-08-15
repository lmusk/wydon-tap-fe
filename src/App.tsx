import { FC, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
// store
import ScreenLoader from './components/ScreenLoader/ScreenLoader';
import MainLayout from './layout/MainLayout';
// import AdminTaskModal from './modals/AdminTaskModal';
import BoostBuyConfirmModal from './modals/BoostBuyConfirmModal';
import BoostEnergyModal from './modals/BoostEnergyModal';
import BoostTapBotModal from './modals/BoostTapBotModal';
import TaskChannelModal from './modals/TaskChannelModal';

import useModal from './hooks/useModal';
import { MODAL_SETTING } from './routes';
// import Admin from './panels/Admin/Admin';
import Balance from './panels/Balance/Balance';
import Boosts from './panels/Boosts/Boosts';
import Checkout from './panels/Checkout';
import CheckoutFailed from './panels/Checkout/Failed';
import CheckoutSuccess from './panels/Checkout/Success';
import CreateTeam from './panels/CreateTeam/CreateTeam';
import FlashesPage from './panels/Flashes';
import Friends from './panels/Friends/Friends';
import FriendsBonus from './panels/Friends/FriendsBonus';
import TabGame from './panels/Game/TapGame';
import GamePage from './panels/Game';
import GoldSwap from './panels/GoldSwap/GoldSwap';
import Leaderboard from './panels/Leaderboard';
import LevelPage from './panels/Level';
import MyTickets from './panels/MyTickets';
import Statistics from './panels/Statistics/Statistics';
import Tasks from './panels/Tasks/Tasks';
import Team from './panels/Team/Team';
import Teams from './panels/Teams/Teams';
import TeamSettings from './panels/TeamSettings/TeamSettings';
import Wallet from './panels/Wallet';
import Withdrawal from './panels/Withdrawal/Withdrawal';
import {
    ROUTE_BOOSTS,
    ROUTE_CHECKOUT,
    ROUTE_CHECKOUT_FAILED,
    ROUTE_CHECKOUT_SUCCESS,
    ROUTE_DASH,
    ROUTE_FLASHES,
    ROUTE_FRIENDS,
    ROUTE_HOME,
    ROUTE_LEADERBOARD,
    ROUTE_LEVEL,
    ROUTE_MY_TICKETS,
    ROUTE_TAB,
    ROUTE_TASKS,
    ROUTE_WALLET
} from './routes';

import {
    getDailyEnergySelector,
    getEnergyLeftSelector,
    getRechargingEnergyPerSecondSelector
} from './store/app.selectors';
import { appActions } from './store/app.slice';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { socketActions } from './store/socket.slice';
import { getScreenPopupSelector } from './store/ui.selectors';
import { uiActions } from './store/ui.slice';
import { isPlatformSupported } from './telegram';
import { useToast } from './utils/context/ToastrContext';
import DashGame from './panels/Game/DashGame';
import { env } from './envs';
import LanguageModal from './modals/LanguageModal';
import SettingModal from './modals/SettingModal';

let timerId: any = null;

const tg = window.Telegram.WebApp;

const App = ({ screenMode }: { screenMode: boolean }) => {
    const { i18n } = useTranslation();
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const energyLeft = useAppSelector(getEnergyLeftSelector);
    const rechargingEnergyPerSecond = useAppSelector(getRechargingEnergyPerSecondSelector);
    const dailyEnergy = useAppSelector(getDailyEnergySelector);
    const screenPopup = useAppSelector(getScreenPopupSelector);
    const { setActiveModal } = useModal();
    const toast = useToast();

    useEffect(() => {
        const lang = localStorage.getItem('lang');
        i18n.changeLanguage(String(lang));
    }, []);

    useEffect(() => {
        dispatch(appActions.setFullScreenMode(screenMode));
    }, [screenMode])

    const init = async () => {
        if (!isPlatformSupported()) {
            dispatch(uiActions.setScreenPopup('unSupportPlatform'));
            return;
        }
        dispatch(socketActions.initSocket({ toast, t }));
    };

    tg.SettingsButton.onClick(() => {
        setActiveModal(MODAL_SETTING);
    })

    useEffect(() => {
        init().then();
        return removeTimer;
    }, []);

    const removeTimer = () => {
        clearInterval(timerId);
        timerId = null;
    };

    const addTimers = () => {
        timerId = setInterval(() => {
            if (energyLeft === null || rechargingEnergyPerSecond === null || dailyEnergy === null) {
                return;
            }

            if (energyLeft >= dailyEnergy) {
                return;
            }

            let newValue = energyLeft + rechargingEnergyPerSecond;
            if (newValue > dailyEnergy) {
                newValue = dailyEnergy;
            }

            dispatch(appActions.setEnergyLeft(newValue));
        }, 1000);
    };

    useEffect(() => {
        if (timerId !== null) {
            removeTimer();
        }
        addTimers();
    }, [energyLeft]);

    return (
        <div className={`main-bg`}>
            <ScreenLoader content={screenPopup} />
            <BrowserRouter>
                <Routes>
                    <Route path={ROUTE_HOME} element={<MainLayout />}>
                        <Route index element={<GamePage />} />
                        <Route path={ROUTE_TAB} element={<TabGame />} />
                        <Route path={ROUTE_DASH} element={<DashGame />} />
                        <Route path={ROUTE_FLASHES} element={<FlashesPage />} />
                        <Route path={ROUTE_CHECKOUT} element={<Checkout />} />
                        <Route path={ROUTE_CHECKOUT_SUCCESS} element={<CheckoutSuccess />} />
                        <Route path={ROUTE_CHECKOUT_FAILED} element={<CheckoutFailed />} />
                        <Route path={ROUTE_MY_TICKETS} element={<MyTickets screenMode={screenMode} />} />
                        <Route path={ROUTE_LEADERBOARD} element={<Leaderboard />} />
                        <Route path={ROUTE_WALLET} element={<Wallet />} />
                        <Route path={ROUTE_TASKS} element={<Tasks />} />
                    </Route>
                    <Route path={ROUTE_LEVEL} element={<LevelPage />} />
                    <Route path={ROUTE_BOOSTS} element={<Boosts />} />
                    <Route path={ROUTE_FRIENDS} element={<Friends />} />

                    {/* <Route path={'/admin'} element={<Admin />} /> */}
                    <Route path={'/team/list'} element={<Teams />} />
                    <Route path={`/team/:id?`} element={<Team />} />
                    <Route path={'/team/create'} element={<CreateTeam />} />
                    <Route path={'/team/settings'} element={<TeamSettings />} />
                    <Route path={'/goldSwap'} element={<GoldSwap />} />
                    <Route path={'/friendsBonus'} element={<FriendsBonus />} />

                    <Route path={'/statistics'} element={<Statistics />} />
                    <Route path={'/balance'} element={<Balance />} />
                    <Route path={'/withdrawal'} element={<Withdrawal />} />
                    <Route path="*">panel not found</Route>
                </Routes>
                <TaskChannelModal />
                <SettingModal />
            </BrowserRouter>

            <BoostEnergyModal />
            <BoostBuyConfirmModal />
            {/* <AdminTaskModal /> */}
            <BoostTapBotModal />
            <LanguageModal />
        </div>
    );
};

export default App;
