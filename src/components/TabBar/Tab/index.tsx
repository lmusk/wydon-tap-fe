import { FC } from 'react';
import clsx from 'clsx';
import styles from './styles.module.scss';

export interface TabProps {
    icon?: React.ReactNode;
    name: string;
    isActive?: boolean;
    hasBadge?: boolean;
    onClick?: () => void;
    small?: boolean;
    hasShadow?: boolean;
    classProps?: string;
    fontProps?: string;
}

const Tab: FC<TabProps> = ({ icon, name, isActive, hasBadge, onClick, small, hasShadow, classProps, fontProps }) => {
    return (
        <div
            className={`${clsx(styles['container'], {
                [styles['container--active']]: isActive,
                [styles['container--has-badge']]: hasBadge,
                [styles['container--small']]: small,
                [styles['container--has-shadow']]: hasShadow,
                [styles['container--fixed-size']]: icon
            })} ${classProps}`}
            onClick={onClick}
        >
            <div
                className={clsx(styles['content'], {
                    [styles['content--active']]: isActive,
                    [styles['content--small']]: small,
                    [styles['content--padded']]: !icon
                })}
            >
                {icon}
                <span className={fontProps}>{name}</span>
            </div>
        </div>
    );
};

export default Tab;
