import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const Timer = ({ setExpireTime }: { setExpireTime: (value: boolean) => void }) => {
    const { t } = useTranslation();
    const [range, setRange] = useState(120);

    const makeFreeTicket = async () => {
        setExpireTime(true);
    }
    useEffect(() => {
        const timer = setInterval(() => {
            setRange((prevTime) => prevTime - 1);
        }, 1000);

        if (range <= 0) {
            clearInterval(timer);
            makeFreeTicket();
        };

        return () => clearInterval(timer); // Cleanup the timer
    }, [range]);

    const mins = Math.floor((range % 3600) / 60);
    const secs = range % 60;

    return (
        <div className={'flex flex-row gap-1'}>
            <span className="text-[#b00000]">{t('tickestReservedFor')}</span>
            <span className={'text-[#b00000] font-semibold'}>
                {mins > 10 ? mins : `0${mins}`}:{secs > 10 ? secs : `0${secs}`}
            </span>
        </div>
    );
};

export default Timer;
