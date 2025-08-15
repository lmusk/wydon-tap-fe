import { FC, ReactNode } from 'react';
import clsx from 'clsx';
// store
import { getScreenMode } from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';

import styles from './styles.module.scss';

interface Props {
    children: ReactNode;
    title?: string;
    subtitle?: string;
    topContent?: ReactNode;
    scrollable?: boolean;
    className?: string;
}

const PageWrapper: FC<Props> = ({ children, scrollable = false, title, subtitle, topContent, className }) => {
    const screenMode = useAppSelector(getScreenMode);

    return (
        <main
            id='page-wrapper'
            className={clsx(
                styles['page-wrapper'],
                {
                    [styles['page-wrapper--scrollable']]: scrollable
                },
                className,
                screenMode && 'mt-[70px] pb-44'
            )}
        >
            <div className={styles['page-wrapper__top-content']}>
                {title && <h1 className={clsx(styles['page-wrapper__top-content__title'], 'font-bold')}>{title}</h1>}
                {subtitle && <h2 className={styles['page-wrapper__top-content__subtitle']}>{subtitle}</h2>}
                {topContent && topContent}
            </div>
            {children}
        </main>
    );
};

export default PageWrapper;
