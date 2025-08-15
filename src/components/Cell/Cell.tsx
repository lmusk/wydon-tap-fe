import { FC, MouseEventHandler, ReactNode } from 'react';
import './Cell.css';

interface CellProps {
    title: string;
    before?: ReactNode;
    after?: ReactNode;
    children?: ReactNode;
    titleAfter?: ReactNode;
    titleAfterRight?: ReactNode;
    titleFontSize?: string;
    titleFontWeight?: number;
    titleAfterFontSize?: string;
    beforeSize?: string;
    beforeBorderRadius?: string;
    marginBottom?: string;
    onClick?: MouseEventHandler<HTMLDivElement>;
}

const Cell: FC<CellProps> = (props) => {
    return (
        <div className="Cell--container" style={{ marginBottom: props.marginBottom ?? '16px' }} onClick={props.onClick}>
            {props.before && (
                <div
                    className="Cell--before"
                    style={{
                        width: props.beforeSize ?? '48px',
                        height: props.beforeSize ?? '48px',
                        borderRadius: props.beforeBorderRadius ?? '16px'
                    }}
                >
                    {props.before}
                </div>
            )}

            <div className="Cell--content">
                <div className="Cell--title-container">
                    <div
                        className="Cell--title"
                        style={{
                            fontSize: props.titleFontSize ?? '18px',
                            fontWeight: props.titleFontWeight ?? 500
                        }}
                    >
                        <p>{props.title}</p>
                    </div>

                    {props.titleAfter && (
                        <div className="Cell--title-after" style={{ fontSize: props.titleAfterFontSize ?? '16px' }}>
                            {props.titleAfter}
                        </div>
                    )}
                    {props.titleAfterRight && <div className="Cell--title-after-right">{props.titleAfterRight}</div>}
                </div>

                {props.children && <div className="Cell--children">{props.children}</div>}
            </div>

            {props.after && <div className="Cell--after">{props.after}</div>}
        </div>
    );
};

export default Cell;
