import { FC, ReactNode } from 'react';
import clsx from 'clsx';
import Img from '@/components/Img/Img';

interface ReceiptProps {
    state: 'success' | 'failed';
    children: ReactNode;
}

const Receipt: FC<ReceiptProps> = ({ state, children }) => {
    return (
        <div className="relative w-full bg-[#F2F3F4] rounded-lg flex flex-col items-center shadow-lg p-5 pt-20 mt-20">
            <div className="absolute top-0 p-5 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full w-fit left-1/2">
                <Img
                    src={`/images/payment/${state}.png`}
                    alt={state}
                    className={clsx('w-20 h-20 p-5 bg-green-700 rounded-full', {
                        'bg-red-700 rotate-45': state === 'failed'
                    })}
                />
            </div>
            {children}
        </div>
    );
};

export default Receipt;
