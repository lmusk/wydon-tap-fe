import { FC, ReactNode } from 'react';
import { clsx } from 'clsx';
import styles from './styles.module.scss';

interface SectionProps {
    children: ReactNode;
    className?: string;
}

const Section: FC<SectionProps> = ({ children, className }) => {
    return <div className={clsx(styles['section'], className)}>{children}</div>;
};

export default Section;
