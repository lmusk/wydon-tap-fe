import { FC, ReactNode } from 'react';
import './EmojiRectangle.css';

interface EmojiRectangleProps {
    children: ReactNode;
    size?: number;
    background?: string;
}

const EmojiRectangle: FC<EmojiRectangleProps> = ({ children, size = 48, background = 'rgba(256, 256, 256, .7)' }) => {
    return (
        <div
            className="EmojiRectangle EmojiRectangle--container"
            style={{
                width: size,
                height: size,
                background: background
            }}
        >
            {children}
        </div>
    );
};

export default EmojiRectangle;
