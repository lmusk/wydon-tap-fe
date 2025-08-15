import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const socketSlice = createSlice({
    name: 'socket',
    initialState: {
        initialized: false,
        connected: false,
        createTicketState: false,
        endTicketState: false,
        taskHasBadge: false,
    },
    reducers: {
        initSocket: (state, toast: PayloadAction<any>) => { },
        stopSocket: () => { },
        connectionEstablished: (state) => {
            state.connected = true;
        },
        connectionLost: (state) => {
            state.connected = false;
        },
        setInitialized: (state, action: PayloadAction<boolean>) => {
            state.initialized = action.payload;
        },
        setCreateTicketState: (state, action: PayloadAction<boolean>) => {
            state.createTicketState = action.payload;
        },
        setEndTicketState: (state, action: PayloadAction<boolean>) => {
            state.endTicketState = action.payload;
        },
        setTaskHasBadge: (state, action: PayloadAction<boolean>) => {
            state.taskHasBadge = action.payload;
        }
    }
});

export const socketActions = socketSlice.actions;
export const socketReducer = socketSlice.reducer;
