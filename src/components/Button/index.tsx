import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.scss';
import { ButtonProps } from './types';

const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'medium',
    children,
    className,
    isLoading = false,
    fullWidth = false,
    disabled,
    ...props
}) => {
    const buttonClasses = clsx(
        styles.button,
        styles[variant],
        styles[size],
        {
            [styles.loading]: isLoading,
            [styles.fullWidth]: fullWidth
        },
        className
    );

    return (
        <button className={buttonClasses} disabled={disabled || isLoading} {...props}>
            {children}
        </button>
    );
};

export default Button;
