import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';

import { useAppDispatch } from '@/store/hooks';
import { appActions } from '@/store/app.slice';
import styles from './styles.module.scss';

interface CounterButtonProps {
    defaultValue: number;
    maxValue?: number;
    minValue?: number;
    isFlash?: boolean;
    error?: string;
    setOnBlur?: (value: boolean) => void;
    onChange: (value: number) => void;
}

const CounterButton: FC<CounterButtonProps> = ({ defaultValue, maxValue, minValue = 1, isFlash = false, error, onChange, setOnBlur }) => {
    const [count, setCount] = useState(defaultValue);
    const dispatch = useAppDispatch();

    const { t } = useTranslation();
    const [counterState, setCounterState] = useState<boolean>(false);

    const handleChangeCount = (value: number) => {
        const newCount = count + value;
        if ((maxValue || maxValue === 0) && newCount > maxValue) {
            if (isFlash) {
                setCounterState(true);
            }
            return;
        } else {
            setCounterState(false);
        }
        if ((minValue || minValue === 0) && newCount < minValue) return;
        setCount(newCount);
        onChange(newCount);
    };

    const handleChangeInput = (_value: string) => {
        if (_value === '') {
            _value = '0';
        }
        const regex = /^-?\d+(\.\d+)?$/;
        if (!regex.test(_value)) return;
        const value = Number(_value);
        if ((maxValue || maxValue === 0) && value > maxValue) {
            if (isFlash) {
                setCounterState(true);
                setCount(maxValue);
                onChange(maxValue);
            }
            return;
        } else {
            setCounterState(false);
        }
        if ((minValue || minValue === 0) && value < minValue) return;
        setCount(value);
        onChange(value);
    };

    const handleFocus = (e: any) => {
        e.preventDefault();
        dispatch(appActions.setHiddenMode(true));
        if (setOnBlur) setOnBlur(true);
    };

    const handleBlur = () => {
        dispatch(appActions.setHiddenMode(false));
        if (setOnBlur) setOnBlur(false);
    };

    return (
        <div className='w-full max-w-[120px] relative'>
            {counterState && error && <label className='text-xs absolute -top-5 right-2 text-[red] text-nowrap'>{t(error)}</label>}
            <div className={`${styles['counter-button']} flex flex-row px-[7.39px] bg-[#F2F3F4] ${counterState ? 'border border-[red]' : ''}`}>
                <span
                    className={`${clsx(styles['counter-button__button'], styles['counter-button__button-minus'], {
                        [styles['counter-button__button--disabled']]: minValue && count === minValue
                    })}
                     font-bold`}
                    onClick={() => handleChangeCount(-1)}
                >
                    -
                </span>
                <input
                    className={`${styles['counter-button__count']} text-center border-none outline-none bg-[#F2F3F4]`}
                    value={Number(count.toString())}
                    onChange={(e) => handleChangeInput(e.target.value)}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                />
                <span
                    className={`${clsx(styles['counter-button__button'], styles['counter-button__button-plus'], {
                        [styles['counter-button__button--disabled']]: maxValue && count === maxValue
                    })}
                     font-bold`}
                    onClick={() => handleChangeCount(1)}
                >
                    +
                </span>
            </div>
        </div>
    );
};

export default CounterButton;