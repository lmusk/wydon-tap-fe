import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import { IFlashItem, ICheckOut } from '../types/flash';

export interface FlashState {
    activeFlash: null | IFlashItem;
    buyTicketCount: number;
    checkout: ICheckOut | null;
    hasBadge: boolean;
}

const initialState: FlashState = {
    activeFlash: null,
    buyTicketCount: 0,
    checkout: null,
    hasBadge: false
};

export const flashSlice = createSlice({
    name: 'flash',
    initialState,
    reducers: {
        setActiveFlash: (state, action: PayloadAction<FlashState['activeFlash']>) => {
            state.activeFlash = action.payload;
        },
        setBuyTicketCount: (state, action: PayloadAction<FlashState['buyTicketCount']>) => {
            state.buyTicketCount = action.payload;
        },
        setCheckout: (state, action: PayloadAction<FlashState['checkout']>) => {
            state.checkout = action.payload;
        },
        setHasBadge: (state, action: PayloadAction<FlashState['hasBadge']>) => {
            state.hasBadge = action.payload;
        },
        setMany: (state, action: PayloadAction<Partial<FlashState>>) => {
            return { ...state, ...action.payload };
        }
    }
});
export const flashActions = flashSlice.actions;
export const flashReducer = flashSlice.reducer;
