import { PropsWithChildren, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { isPlatformSupported } from '../telegram';

export const OnlySupportedPlatforms: React.FC<PropsWithChildren> = ({ children }) => {
    const platformSupported = isPlatformSupported();
    const navigate = useNavigate();

    useEffect(() => {
        if (!platformSupported) {
            navigate('/unsupported');
        }
    }, [platformSupported]);

    return <>{children}</>;
};
