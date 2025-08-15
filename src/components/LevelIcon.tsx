import { FC } from 'react';
import clsx from 'clsx';
import Img from './Img/Img';

interface LevelIconProps {
    level: number;
    className?: string;
}

const LevelIcon: FC<LevelIconProps> = ({ level, className }) => {
    const imgNum = level % 20;
    return (
        <div
            className={clsx(
                'w-[60px] h-[60px] p-2 bg-gradient-to-r from-slate-200 to-slate-400 rounded-full relative overflow-hidden',
                className
            )}
        >
            <div className="absolute inset-0 bg-yellow-300 rounded-full opacity-50 blur-xl" />
            <Img
                src={`/images/levels/new-levels/${imgNum || 20}.png`}
                className="relative z-10 object-cover w-full h-full"
            />
        </div>
    );
};

export default LevelIcon;
