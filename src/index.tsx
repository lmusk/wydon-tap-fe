import { NextUIProvider } from '@nextui-org/react';
import { TonConnectUIProvider } from '@tonconnect/ui-react';
import { WebAppProvider } from '@vkruglikov/react-telegram-web-app';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';

import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import './firebase';
import './i18n';

import store from './store/store';
import './styles/style.css';

import { setupTelegramApp } from './telegram';
import ToastProvider from './utils/context/ToastrContext';
import { TonClientProvider } from './utils/context/TonContext';

const data = setupTelegramApp();

const rootDiv = document.getElementById('root');

if (!rootDiv) {
    throw new Error('Root div not found');
}

const root = createRoot(rootDiv);

root.render(
    <Provider store={store}>
        <TonConnectUIProvider
            manifestUrl={import.meta.env.VITE_MANIFEST_URL}
            actionsConfiguration={{ twaReturnUrl: 'https://t.me/tma_jetton_processing_bot/tma_jetton_processing' }}
        >
            <TonClientProvider>
                <WebAppProvider options={{ smoothButtonsTransition: false }}>
                    <ToastProvider>
                        <NextUIProvider>
                            <ErrorBoundary>
                                <App screenMode={data} />
                            </ErrorBoundary>
                        </NextUIProvider>
                    </ToastProvider>
                </WebAppProvider>
            </TonClientProvider>
        </TonConnectUIProvider>
    </Provider>
);
