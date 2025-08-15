import { FC, ReactNode } from 'react';
// store
import { getScreenMode } from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';
import './Panel.css';

interface PanelProps {
    children: ReactNode;
}

const Panel: FC<PanelProps> = ({ children }) => {
    const screenMode = useAppSelector(getScreenMode);
    return (
        <div id="Panel" className={`Panel--container min-h-screen ${screenMode && 'pt-[72px]'}`}>
            <div className="Panel--content">{children}</div>
        </div>
    );
};

export default Panel;
