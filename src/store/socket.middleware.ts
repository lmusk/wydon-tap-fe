import { Middleware } from '@reduxjs/toolkit';
import { appActions, AppState } from './app.slice';
import { socketActions } from './socket.slice';
import { uiActions } from './ui.slice';
import SocketFactory, { SocketConnection } from '../utils/SocketFactory';
import { flashActions } from './flash.slice';

enum SocketEvents {
    Connect = 'connect',
    Disconnect = 'disconnect',
    DisconnectManyConnections = 'disconnect-many-connections',
    ConnectError = 'connect_error',
    UpdateScore = 'UPDATE_SCORE',
    CREATE_FLASH = 'CREATE_FLASH',
    END_FLASH = 'END_FLASH',
    WINNER_FLASH = 'WINNER_FLASH',
    CREATE_TASK = 'CREATE_TASK'
}

export const socketMiddleware: Middleware = (store) => {
    let socket: SocketConnection;

    return (next) => (action) => {
        if (socketActions.initSocket.match(action)) {
            if (!socket && typeof window !== 'undefined') {
                socket = SocketFactory.create();

                socket.socket.on(SocketEvents.Connect, () => {
                    console.log('[Websocket] connect');
                    store.dispatch(socketActions.connectionEstablished());
                    store.dispatch(uiActions.setScreenPopup(null));
                });

                socket.socket.on(SocketEvents.Disconnect, (reason: string) => {
                    console.log('[Websocket] disconnect', reason);
                    store.dispatch(socketActions.connectionLost());
                    store.dispatch(uiActions.setScreenPopup('connection'));
                });

                socket.socket.on(SocketEvents.DisconnectManyConnections, () => {
                    console.log('[Websocket] disconnect-many-connections');
                    store.dispatch(socketActions.connectionLost());
                    store.dispatch(uiActions.setScreenPopup('manyConnections'));
                });

                socket.socket.on(SocketEvents.ConnectError, () => {
                    console.log('[Websocket] connect error');
                    store.dispatch(socketActions.connectionLost());
                    store.dispatch(uiActions.setScreenPopup('connection'));
                });

                socket.socket.on(SocketEvents.UpdateScore, (data: Partial<AppState>) => {
                    console.log('[Websocket] UPDATE_SCORE', data);

                    store.dispatch(appActions.setMany(data));
                });

                socket.socket.on(SocketEvents.CREATE_FLASH, () => {
                    store.dispatch(flashActions.setHasBadge(true));
                    action.payload.toast.addToast(action.payload.t('newFlashPublished'), action.payload.t('newFlash'));
                });

                socket.socket.on(SocketEvents.CREATE_TASK, () => {
                    store.dispatch(socketActions.setTaskHasBadge(true));
                })

                socket.socket.on(SocketEvents.END_FLASH, (flash_id: string) => {
                    store.dispatch(socketActions.setEndTicketState(true));
                    setTimeout(() => {
                        store.dispatch(socketActions.setEndTicketState(false));
                    }, 1000);
                    action.payload.toast.addToast(action.payload.t('flashDraw'), `🔚Wydonian,${action.payload.t('flashTab')} ${flash_id} ${action.payload.t('isOver')}🔚`);
                });

                socket.socket.on(SocketEvents.WINNER_FLASH, () => {
                    action.payload.toast.addToast(action.payload.t('drawnFlash'), action.payload.t('winner'));
                });

                socket.socket.connect();

                store.dispatch(socketActions.setInitialized(true));
            } else if (socketActions.stopSocket.match(action)) {
                socket.socket.off(SocketEvents.Connect);
                socket.socket.off(SocketEvents.Disconnect);
                socket.socket.off(SocketEvents.DisconnectManyConnections);
                socket.socket.off(SocketEvents.ConnectError);
                socket.socket.off(SocketEvents.UpdateScore);
                socket.socket.off(SocketEvents.CREATE_FLASH);
                socket.socket.off(SocketEvents.END_FLASH);
                socket.socket.off(SocketEvents.WINNER_FLASH);
                socket.socket.disconnect();
            }
        }

        return next(action);
    };
};
