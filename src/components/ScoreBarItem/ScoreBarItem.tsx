import React, { FC, ReactNode } from 'react';
import Img from '../Img/Img';
import './ScoreBarItem.css';

interface ScoreBarItemProps {
    text: string;
    textAfter?: ReactNode;
    imagePath?: string | null;
    align: 'left' | 'right';
    onClick?: React.MouseEventHandler<HTMLDivElement>;
}

const ScoreBarItem: FC<ScoreBarItemProps> = ({ text, textAfter, imagePath, align, onClick }) => {
    return (
        <div className="ScoreBarItem--container" onClick={onClick}>
            {imagePath ? (
                <div className={`ScoreBarItem--circle ScoreBarItem--circle-${align}`}>
                    <Img src={imagePath} />
                </div>
            ) : null}

            <div className={`ScoreBarItem--content ScoreBarItem--content-${align}`}>
                <div className="ScoreBarItem--content-text">
                    <p>{text}</p>

                    {textAfter && <div className="ScoreBarItem--text-after">{textAfter}</div>}
                </div>
            </div>
        </div>
    );
};

export default ScoreBarItem;
