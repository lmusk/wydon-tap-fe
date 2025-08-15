import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import { LevelType, TeamType } from './types';

export interface AppState {
    team: null | 'no' | TeamType;
    discount: null | LevelType;
    freeticket: null | LevelType;
    level: null | LevelType;
    gold: null | number;
    usdt: null | number;
    autoclickEndTime: null | number;
    rocket: null | number;
    wpts: null | number;
    wallet: null | string;
    energyLeft: null | number;
    dailyEnergy: null | number;
    rechargingEnergyPerSecond: null | number;
    goldPerClick: null | number;
    fullScreenMode: boolean;
    hiddenMode: boolean;
}

const initialState: AppState = {
    team: null,
    discount: null,
    freeticket: null,
    level: null,
    gold: null,
    usdt: null,
    wpts: null,
    wallet: null,
    autoclickEndTime: null,
    rocket: null,
    energyLeft: null,
    dailyEnergy: null,
    rechargingEnergyPerSecond: null,
    goldPerClick: null,
    fullScreenMode: false,
    hiddenMode: false
};

export const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        setTeam: (state, action: PayloadAction<AppState['team']>) => {
            state.team = action.payload;
        },
        setLevel: (state, action: PayloadAction<AppState['level']>) => {
            state.level = action.payload;
        },
        setDiscount: (state, action: PayloadAction<AppState['discount']>) => {
            state.discount = action.payload;
        },
        setFreeTicket: (state, action: PayloadAction<AppState['freeticket']>) => {
            state.freeticket = action.payload;
        },
        setGold: (state, action: PayloadAction<AppState['gold']>) => {
            state.gold = action.payload;
        },
        setFullScreenMode: (state, action: PayloadAction<AppState['fullScreenMode']>) => {
            state.fullScreenMode = action.payload;
        },
        setHiddenMode: (state, action: PayloadAction<AppState['hiddenMode']>) => {
            state.hiddenMode = action.payload;
        },
        addGold: (state, action: PayloadAction<number>) => {
            if (state.gold === null) {
                return;
            }
            state.gold = state.gold + action.payload;
        },
        reduceGold: (state, action: PayloadAction<number>) => {
            if (state.gold === null) {
                return;
            }
            state.gold = state.gold - action.payload;
        },
        setUsdt: (state, action: PayloadAction<AppState['usdt']>) => {
            state.usdt = action.payload;
        },
        setWallet: (state, action: PayloadAction<AppState['wallet']>) => {
            state.wallet = action.payload;
        },
        setWpts: (state, action: PayloadAction<AppState['wpts']>) => {
            state.wpts = action.payload;
        },
        addWpts: (state, action: PayloadAction<number>) => {
            if (state.wpts === null) {
                return;
            }
            state.wpts = state.wpts + action.payload;
        },
        reduceWpts: (state, action: PayloadAction<number>) => {
            if (state.wpts === null) {
                return;
            }
            state.wpts = state.wpts - action.payload;
        },
        setAutoclickEndTime: (state, action: PayloadAction<AppState['autoclickEndTime']>) => {
            state.autoclickEndTime = action.payload;
        },
        setRocket: (state, action: PayloadAction<AppState['rocket']>) => {
            state.rocket = action.payload;
        },
        addRocket: (state, action: PayloadAction<number>) => {
            if (state.rocket === null) {
                return;
            }
            state.rocket = state.rocket + action.payload;
        },
        reduceRocket: (state, action: PayloadAction<number>) => {
            if (state.rocket === null) {
                return;
            }
            state.rocket = state.rocket - action.payload;
        },
        setEnergyLeft: (state, action: PayloadAction<AppState['energyLeft']>) => {
            state.energyLeft = action.payload;
        },
        reduceEnergyLeft: (state, action: PayloadAction<number>) => {
            if (state.energyLeft === null) {
                return;
            }
            state.energyLeft = state.energyLeft - action.payload;
        },
        setDailyEnergy: (state, action: PayloadAction<AppState['dailyEnergy']>) => {
            state.dailyEnergy = action.payload;
        },
        FsetRechargingEnergyPerSecond: (state, action: PayloadAction<AppState['rechargingEnergyPerSecond']>) => {
            state.rechargingEnergyPerSecond = action.payload;
        },
        setGoldPerClick: (state, action: PayloadAction<AppState['goldPerClick']>) => {
            state.goldPerClick = action.payload;
        },
        setAutoClickEndTime: (state, action: PayloadAction<AppState['autoclickEndTime']>) => {
            state.autoclickEndTime = action.payload;
        },
        setMany: (state, action: PayloadAction<Partial<AppState>>) => {
            return { ...state, ...action.payload };
        }
    }
});
export const appActions = appSlice.actions;
export const appReducer = appSlice.reducer;
