import React from 'react';
// store
import { useAppSelector } from '@/store/hooks';
import { getScreenMode } from '@/store/app.selectors';

import Button from '../Button';
import './style.css';

// -----------------------------------------------------------------------------

interface ToastMessage {
    id: string;
    title: string;
    content: string;
    action: {
        name: string;
        action: () => void;
    };
}

const Toastr: React.FC<{ messages: ToastMessage[]; removeToast: (id: string) => void }> = ({
    messages,
    removeToast
}) => {
    const screenMode = useAppSelector(getScreenMode);

    return (
        <div className="toastr">
            <div className={`toastr-container ${screenMode && 'top-24'}`}>
                {messages.map((msg) => (
                    <div key={msg.id} className="toastr-toast">
                        <div className="flex flex-col items-start text-[14px] font-[600] leading-[19.6px]">
                            <div>{msg.title}</div>
                            <div>{msg.content}</div>
                        </div>

                        <Button
                            className="px-[15px] py-[8px] text-[12px] font-[500] leading-[16.8px] rounded-full"
                            onClick={() => {
                                if (msg.action && msg.action.action) {
                                    msg.action.action();
                                }
                                removeToast(msg.id);
                            }}
                        >
                            {msg.action.name || 'Close'}
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Toastr;
