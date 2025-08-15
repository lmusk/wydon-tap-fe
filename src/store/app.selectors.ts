import { RootState } from './store';

const getEnergyLeftSelector = (s: RootState) => s.app.energyLeft;
const getTeamSelector = (s: RootState) => s.app.team;
const getDiscountSelector = (s: RootState) => s.app.discount;
const getFreeticketSelector = (s: RootState) => s.app.freeticket;
const getLevelSelector = (s: RootState) => s.app.level;
const getGoldSelector = (s: RootState) => s.app.gold;
const getUsdtSelector = (s: RootState) => s.app.usdt;
const getWptsSelector = (s: RootState) => s.app.wpts;
const getAutoclickEndTimeSelector = (s: RootState) => s.app.autoclickEndTime;
const getRocketSelector = (s: RootState) => s.app.rocket;
const getDailyEnergySelector = (s: RootState) => s.app.dailyEnergy;
const getRechargingEnergyPerSecondSelector = (s: RootState) => s.app.rechargingEnergyPerSecond;
const getGoldPerClickSelector = (s: RootState) => s.app.goldPerClick;
const getUserWallet = (s: RootState) => s.app.wallet;
const getScreenMode = (s: RootState) => s.app.fullScreenMode;
const getHiddenMode = (s: RootState) => s.app.hiddenMode;

export {
    getAutoclickEndTimeSelector,
    getDailyEnergySelector,
    getEnergyLeftSelector,
    getGoldPerClickSelector,
    getGoldSelector,
    getDiscountSelector,
    getFreeticketSelector,
    getLevelSelector,
    getRechargingEnergyPerSecondSelector,
    getRocketSelector,
    getTeamSelector,
    getUsdtSelector,
    getWptsSelector,
    getUserWallet,
    getScreenMode,
    getHiddenMode
};
