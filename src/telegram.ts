import { env } from './envs';
import useModal from './hooks/useModal';
import { MODAL_SETTING } from './routes';

const tg = window.Telegram.WebApp;
export default tg;

// import { appActions } from '@/store/app.slice';
// import { useAppDispatch } from '@/store/hooks';

export function setupTelegramApp() {
    // const { setActiveModal } = useModal();
    // const dispatch = useAppDispatch();
    tg.setHeaderColor('#9E9E9E');
    tg.setBackgroundColor('#9E9E9E');
    tg.enableClosingConfirmation();
    tg.ready();
    tg.expand();
    tg.SettingsButton.show();
    tg.disableVerticalSwipes();

    env.eruda
        ? import('eruda').then((eruda) => {
            // Initialize Eruda
            eruda.default.init();
        })
        : '';

    // Check if `requestFullscreen` is a function
    if (tg.platform === 'ios' || tg.platform === 'android') {
        if (typeof tg.requestFullscreen === 'function') {
            try {
                tg.requestFullscreen();
                return true;
            } catch (err) {
                console.error('Error requesting fullscreen:', err);
            }
        } else {
            console.warn('requestFullscreen function is not available.');
        }
    }
    return false;
}

export function isPlatformSupported() {
    return true;
    // return tg.platform === "ios" || tg.platform === "android" || env.development;
}
