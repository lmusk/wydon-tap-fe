import { configureStore } from '@reduxjs/toolkit';
import { env } from '../envs';
import { appReducer } from './app.slice';
import { flashReducer } from './flash.slice';
import { socketMiddleware } from './socket.middleware';
import { socketReducer } from './socket.slice';
import { uiReducer } from './ui.slice';

const store = configureStore({
    reducer: {
        socket: socketReducer,
        ui: uiReducer,
        app: appReducer,
        flash: flashReducer
    },
    devTools: env.development,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({ serializableCheck: false }).concat([socketMiddleware])
});

// Export types for TypeScript usage
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
