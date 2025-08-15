import { FC } from 'react';
import Img from '@components/Img/Img';
import Spacing from '@components/Spacing/Spacing';
import './BoostInfoColumn.css';

interface BoostInfoColumnProps {
    imagePath: string;
    title: string;
    text: string;
}

const BoostInfoColumn: FC<BoostInfoColumnProps> = ({ imagePath, title, text }) => {
    return (
        <div className="BoostInfoColumn--container">
            <Img src={imagePath} />

            <Spacing size={24} />

            <h3>{title}</h3>

            <Spacing size={1} />

            <p>{text}</p>
        </div>
    );
};

export default BoostInfoColumn;
