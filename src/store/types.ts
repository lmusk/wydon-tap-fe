export interface TeamUserType {
    image: string;
    name: string;
    gold: number;
}

export interface TeamType {
    id: number;
    image: string;
    name: string;
    gold: number;
    usersCount: number;
    topUsers: TeamUserType[];
    role: 'member' | 'admin' | 'guest';
    link?: string;
}

export type LevelType = number;

export interface DefaultStateType {
    screenPopup: null | 'connection' | 'unSupportPlatform' | 'manyConnections';
    activeModal: null | string;
    activeModalParams: null | string | number | object;

    // null - not loaded, no - not a team member
    team: null | 'no' | TeamType;

    level: null | LevelType;
    gold: null | number;
    usdt: null | number;
    autoclickEndTime: null | number;
    rocket: null | number;
    wpts: null | number;
    energyLeft: null | number;
    dailyEnergy: null | number;
    rechargingEnergyPerSecond: null | number;
    goldPerClick: null | number;
}
