import { FC } from 'react';
import { Spinner } from '@nextui-org/react';
import { useTranslation } from 'react-i18next';
import './ScreenLoader.css';
import { useParams } from 'react-router-dom';

// todo
interface ScreenLoaderProps {
    content: null | 'connection' | 'unSupportPlatform' | 'manyConnections';
}

const ScreenLoader: FC<ScreenLoaderProps> = ({ content }) => {
    const { t } = useTranslation();

    const path = window.location.pathname;
    const param = path.split('/').pop();

    return (
        content && param !== 'terms' && param !== 'privacy' && (
            <div className="ScreenLoader--container">
                {(content === 'connection' || content === 'manyConnections') && (
                    <>
                        <div className="ScreenLoader--content">
                            <Spinner size="lg" color="default" />
                            <h1>{t('loading')}...</h1>
                        </div>
                    </>
                )}

                {content === 'unSupportPlatform' && (
                    <>
                        <div className="ScreenLoader--content" style={{ marginTop: '5vh' }}>
                            <h1>{t('unSupportPlatform')}</h1>
                        </div>
                    </>
                )}
            </div>
        )
    );
};

export default ScreenLoader;
