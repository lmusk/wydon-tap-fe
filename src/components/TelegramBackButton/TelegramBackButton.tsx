import { FC } from 'react';
import { BackButton } from '@vkruglikov/react-telegram-web-app';
import { useNavigate } from 'react-router-dom';

type IProps = {
    url?: string;
};

const TelegramBackButton: FC<IProps> = ({ url = '' }) => {
    const navigate = useNavigate();

    return <BackButton onClick={() => (url ? navigate(url) : navigate(-1))} />;
};

export default TelegramBackButton;
