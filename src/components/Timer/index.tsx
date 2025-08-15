import { FC, useEffect, useState } from 'react';
import clsx from 'clsx';
import { IFlashItem } from '@/types/flash';

interface TimerProps {
    variant?: 'small' | 'large';
    data: IFlashItem;
}

const Timer: FC<TimerProps> = ({ variant = 'large', data }) => {
    const [range, setRange] = useState(0);

    useEffect(() => {
        const currentTime = new Date().valueOf() / 1000;
        if (data) {
            if (currentTime > data.startdate && currentTime < data.enddate && data.openstatus !== 'end') {
                setRange(data.enddate - Math.floor(currentTime));
            } else {
                setRange(0);
            }
        }
    }, [data]);

    useEffect(() => {
        if (range <= 0 || data.openstatus !== 'open') return;

        const timer = setInterval(() => {
            setRange((prevTime) => prevTime - 1);
        }, 1000);

        return () => clearInterval(timer); // Cleanup the timer
    }, [range]);

    let hrs, mins, secs;
    if (new Date().valueOf() / 1000 > data.startdate) {
        hrs = Math.floor(range / 3600);
        mins = Math.floor((range % 3600) / 60);
        secs = range % 60;
    } else {
        hrs = Math.floor((data.enddate - data.startdate) / 3600);
        mins = Math.floor(((data.enddate - data.startdate) % 3600) / 60);
        secs = (data.enddate - data.startdate) % 60;
    }

    return (
        <div className="flex flex-col items-center">
            <div
                className={clsx('flex flex-row justify-around font-bold w-full text-xl gap-2', {
                    '!text-base': variant === 'small'
                })}
            >
                <span>{hrs > 9 ? hrs : `0${hrs}`}</span>
                <span>:</span>
                <span>{mins > 9 ? mins : `0${mins}`}</span>
                <span>:</span>
                <span>{secs > 9 ? secs : `0${secs}`}</span>
            </div>
            <div className="flex flex-row justify-around w-full text-tiny text-black">
                <span>h</span>
                <span>m</span>
                <span>s</span>
            </div>
        </div>
    );
};

export default Timer;
