import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UiState {
    screenPopup: null | 'connection' | 'unSupportPlatform' | 'manyConnections';
    activeModal: null | string;
    activeModalParams: null | string | number | object;
    modalState: null | number;
}

const initialState: UiState = {
    screenPopup: 'connection',
    activeModal: null,
    activeModalParams: null,
    modalState: null
};

export const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        setScreenPopup: (state, action: PayloadAction<UiState['screenPopup']>) => {
            state.screenPopup = action.payload;
        },
        setActiveModal: (state, action: PayloadAction<UiState['activeModal']>) => {
            state.activeModal = action.payload;
        },
        setActiveModalParams: (state, action: PayloadAction<UiState['activeModalParams']>) => {
            state.activeModalParams = action.payload;
        },
        setModalSate: (state, action: PayloadAction<UiState['modalState']>) => {
            state.modalState = action.payload;
        }
    }
});
export const uiActions = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
