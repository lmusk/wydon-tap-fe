import { FC, ReactNode } from 'react';
import './CellContainer.css';

interface CellContainerProps {
    children: ReactNode;
    padding?: string;
}

const CellContainer: FC<CellContainerProps> = (props) => {
    return (
        <div className="CellContainer--container" style={{ padding: props.padding ?? '24px 16px' }}>
            {props.children}
        </div>
    );
};

export default CellContainer;
