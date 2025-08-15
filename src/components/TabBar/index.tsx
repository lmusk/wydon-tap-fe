import { FC } from 'react';
import clsx from 'clsx';
import Tab, { TabProps } from './Tab';

interface Props {
    tabs: TabProps[];
    small?: boolean;
    className?: string;
}

const TabBar: FC<Props> = ({ tabs, small, className }) => {
    return (
        <div className={clsx('flex justify-around items-center h-full', className)}>
            {tabs.map((tab) => (
                <Tab key={tab.name} {...tab} small={small} />
            ))}
        </div>
    );
};

export default TabBar;
