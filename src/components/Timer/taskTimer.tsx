import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import moment from 'moment-timezone';

const TaskTimer = ({ timezone }: { timezone: string }) => {
    const { t } = useTranslation();
    const [countdown, setCountdown] = useState('00 : 00 : 00');

    const calculateCountdown = async () => {
        const localTime = moment(); // Current local time
        if (timezone) {
            const serverTime = localTime.tz(timezone); // Convert to server time

            // Calculate remaining time until midnight
            const midnight = moment(serverTime).endOf('day');
            const duration = moment.duration(midnight.diff(serverTime));

            let hours = Math.floor(duration.asHours());
            let minutes = duration.minutes();
            let seconds = duration.seconds();

            startCountdown(hours, minutes, seconds);
        }
    };

    const startCountdown = (hours: number, minutes: number, seconds: number) => {
        const interval = setInterval(() => {
            if (hours === 0 && minutes === 0 && seconds === 0) {
                hours = 23;
                minutes = 59;
                seconds = 59;
            }

            // Update countdown display
            setCountdown(`${String(hours).padStart(2, '0')} : ${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`);

            // Decrement the timer
            if (seconds > 0) {
                seconds--;
            } else if (minutes > 0) {
                minutes--;
                seconds = 59;
            } else if (hours > 0) {
                hours--;
                minutes = 59;
                seconds = 59;
            }
        }, 1000);

        // Clear interval on component unmount
        return () => clearInterval(interval);
    };

    useEffect(() => {
        calculateCountdown();
    }, [timezone]);

    return (
        <div className='flex gap-2 px-2'>
            <p className='text-xs text-[#24262680]'>{t('dailyRestartTime')}</p>
            <p className='text-xs text-[#242626] font-semibold'>{countdown}</p>
        </div>
    )
}

export default TaskTimer;