import { FC, ReactNode } from 'react';
import Div from '../Div/Div';
import './Placeholder.css';

interface PlaceholderProps {
    children?: ReactNode;
    title: string;
    text?: string;
}

const Placeholder: FC<PlaceholderProps> = ({ children, title, text }) => {
    return (
        <div className="Placeholder--container">
            {children}
            <h1 className="text-[32px]">{title}</h1>

            {text && (
                <Div>
                    <p>{text}</p>
                </Div>
            )}
        </div>
    );
};

export default Placeholder;
