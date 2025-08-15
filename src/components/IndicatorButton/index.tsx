import { FC } from 'react';
import clsx from 'clsx';
import styles from './styles.module.scss';

interface Props {
    icon: React.ReactNode;
    iconDirection: 'left' | 'right';
    label: number | string;
    small?: boolean;
}

const IndicatorButton: FC<Props> = ({ icon, label, iconDirection, small }) => {
    return (
        <div
            className={clsx(styles['indicator-button'], {
                [styles['indicator-button--small']]: small
            })}
        >
            <div
                className={clsx(styles['indicator-button__icon'], {
                    [styles['indicator-button__icon--small']]: small,
                    [styles['indicator-button__icon--left']]: iconDirection === 'left',
                    [styles['indicator-button__icon--right']]: iconDirection === 'right'
                })}
            >
                {icon}
            </div>
            <span
                className={clsx(styles['indicator-button__label'], {
                    [styles['indicator-button__label--small']]: small,
                    [styles['indicator-button__label--left']]: iconDirection === 'left' && !small,
                    [styles['indicator-button__label--right']]: iconDirection === 'right' && !small,
                    [styles['indicator-button__label--left-small']]: iconDirection === 'left' && small,
                    [styles['indicator-button__label--right-small']]: iconDirection === 'right' && small
                })}
            >
                {label}
            </span>
        </div>
    );
};

export default IndicatorButton;
