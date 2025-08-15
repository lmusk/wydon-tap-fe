import { FC } from 'react';
import clsx from 'clsx';
import styles from './styles.module.scss';

interface Props {
    className?: string;
    progress: number;
    includeLabel?: boolean;
}

const ProgressBar: FC<Props> = ({ progress, className, includeLabel }) => {
    return (
        <div className={clsx(styles['progress-bar'], className)}>
            <div
                className={styles['progress-bar__progress']}
                style={{
                    width: `max(0px, ${progress * 100}%)`,
                    borderTopRightRadius: '20px',
                    borderBottomRightRadius: '20px'
                }}
            >
                {includeLabel && Number(progress * 100) >= 30 && (
                    <div className={styles['progress-bar__progress__label']}>
                        <span>{Number(progress * 100).toFixed(0)}</span>
                        <span>%</span>
                    </div>
                )}
            </div>
            {Number(progress * 100) < 30 && includeLabel && (
                <div className={styles['progress-bar__progress__label']}>
                    <span style={{ color: 'black' }}>{Number(progress * 100).toFixed(0)}</span>
                    <span style={{ color: 'black' }}>%</span>
                </div>
            )}
            <div className={styles['progress-bar__background']} />
        </div>
    );
};

export default ProgressBar;
