import React, { createContext, useContext, useState, ReactNode } from 'react';
import Toastr from '@/components/Toastr';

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

interface ActionProps {
    name: string;
    action: () => void;
}

interface ToastContextProps {
    addToast: (title: string, content: string, action?: ActionProps) => void;
    removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextProps | undefined>(undefined);

export const useToast = (): ToastContextProps => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [messages, setMessages] = useState<ToastMessage[]>([]);

    const addToast = (title: string, content: string, action: ActionProps = { name: '', action: () => {} }) => {
        const id = Date.now().toString();
        setMessages((prev) => [...prev, { id, title, content, action }]);

        const timeout = setTimeout(() => {
            setMessages((prev) => prev.filter((msg) => msg.id !== id));
        }, 5000);

        return () => clearTimeout(timeout);
    };

    const removeToast = (id: string) => {
        setMessages((prev) => prev.filter((msg) => msg.id !== id));
    };

    return (
        <ToastContext.Provider value={{ addToast, removeToast }}>
            {children}
            <Toastr messages={messages} removeToast={removeToast} />
        </ToastContext.Provider>
    );
};

export default ToastProvider;
