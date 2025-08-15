import { FC, useEffect, useState } from 'react';
import Img from '@/components/Img/Img';
import { getAutoclickEndTimeSelector, getEnergyLeftSelector, getGoldPerClickSelector } from '@/store/app.selectors';
import { appActions } from '@/store/app.slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import SocketFactory from '@utils/SocketFactory';
import { getUnixTime } from '@utils/utils';
import './Tab.css';

const socket = SocketFactory.create();

type IProps = {
    screenMode: boolean;
};

const Tap: FC<IProps> = ({ screenMode }) => {
    // animation
    const [clickDigits, setClickDigits] = useState<any>([]);

    const goldPerClick = useAppSelector(getGoldPerClickSelector);
    const energyLeft = useAppSelector(getEnergyLeftSelector);
    const autoclickEndTime = useAppSelector(getAutoclickEndTimeSelector);

    const dispatch = useAppDispatch();

    // Sends 1 click to the server
    const sendClickToServer = (autoclick = false) => {
        socket.socket.emit('CLICKS', { count: 1, autoclick });
        // socket.socket.emit("CLICKS", { count: 99, autoclick });
    };

    useEffect(() => {
        const timerId = setInterval(() => {
            if (autoclickEndTime === null) {
                return;
            }

            if (autoclickEndTime <= getUnixTime()) {
                return;
            }

            click(null, true);
        }, 1000);

        return () => clearInterval(timerId);
    }, [autoclickEndTime, energyLeft]);

    const click = (event?: any, autoclick = false) => {
        if (goldPerClick === null) {
            return;
        }

        if (energyLeft !== null && energyLeft < goldPerClick) {
            return;
        }

        if (energyLeft !== null && energyLeft < 1) {
            return;
        }

        if (event) {
            clickAnimation(event);
        }

        dispatch(appActions.addGold(goldPerClick));
        dispatch(appActions.reduceEnergyLeft(goldPerClick));

        sendClickToServer(autoclick);
    };

    const clickAnimation = (event: any) => {
        let allClickDigits = [...clickDigits];
        if (allClickDigits.length > 50) {
            allClickDigits = allClickDigits.slice(40);
        }

        let cd
        if (screenMode) {
            cd = {
                x: event.touches[0].clientX,
                y: event.touches[0].clientY,
                id: Math.random().toString(36)
            };
        } else {
            cd = {
                x: event.clientX,
                y: event.clientY,
                id: Math.random().toString(36)
            };
        }

        allClickDigits.push(cd);
        setClickDigits(() => allClickDigits);
    };

    return (
        <div className={'w-full flex-1 flex items-center justify-center'}>
            {screenMode ? (
                <Img
                    className="CoinButton--content max-w-[280px] max-h-[280px] h-small:max-w-[200px] h-small:max-h-[200px] aspect-square object-contain w-full"
                    src="/images/coins/points.png"
                    onTouchStart={click}
                />
            ) : (
                <Img
                    className="CoinButton--content max-w-[280px] max-h-[280px] h-small:max-w-[200px] h-small:max-h-[200px] aspect-square object-contain w-full"
                    src="/images/coins/points.png"
                    onClick={click}
                />
            )}
            <div className="CoinButton--digits--container">
                {clickDigits.map((digit: any) => (
                    <p
                        key={digit.id}
                        style={{
                            top: digit.y,
                            left: digit.x
                        }}
                    >
                        {goldPerClick}
                    </p>
                ))}
            </div>
        </div>
    );
};

export default Tap;
