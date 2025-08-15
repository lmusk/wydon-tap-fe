import { useEffect, useState } from 'react';

const useCountdown = (autoclickEndTime: number) => {
    const [countDown, setCountDown] = useState(autoclickEndTime * 1000 - new Date().getTime());

    useEffect(() => {
        const interval = setInterval(() => {
            setCountDown(autoclickEndTime * 1000 - new Date().getTime());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return getReturnValues(countDown);
};

const getReturnValues = (countDown: number) => {
    // calculate time left
    const hours = Math.floor(countDown / (1000 * 60 * 60));
    const minutes = Math.floor((countDown % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((countDown % (1000 * 60)) / 1000);

    return [hours, minutes, seconds];
};

export { getReturnValues, useCountdown };
