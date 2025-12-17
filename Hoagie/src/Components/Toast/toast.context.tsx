import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ToastComponent } from './toast.component';

type ToastType = 'success' | 'info' | 'warning' | 'error';

interface ToastState {
    visible: boolean;
    type: ToastType;
    message: string;
}

interface ToastContextData {
    showToast: (type: ToastType, message: string) => void;
    showSuccess: (message: string) => void;
    showError: (message: string) => void;
    showWarning: (message: string) => void;
    showInfo: (message: string) => void;
    hideToast: () => void;
}

const ToastContext = createContext<ToastContextData>({} as ToastContextData);

interface ToastProviderProps {
    children: ReactNode;
    duration?: number;
    position?: 'top' | 'bottom';
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ 
    children, 
    duration = 3000,
    position = 'bottom'
}) => {
    const [toast, setToast] = useState<ToastState>({
        visible: false,
        type: 'info',
        message: ''
    });

    const showToast = useCallback((type: ToastType, message: string) => {
        setToast({
            visible: true,
            type,
            message
        });
    }, []);

    const hideToast = useCallback(() => {
        setToast(prev => ({
            ...prev,
            visible: false
        }));
    }, []);

    const showSuccess = useCallback((message: string) => {
        showToast('success', message);
    }, [showToast]);

    const showError = useCallback((message: string) => {
        showToast('error', message);
    }, [showToast]);

    const showWarning = useCallback((message: string) => {
        showToast('warning', message);
    }, [showToast]);

    const showInfo = useCallback((message: string) => {
        showToast('info', message);
    }, [showToast]);

    return (
        <ToastContext.Provider
            value={{
                showToast,
                showSuccess,
                showError,
                showWarning,
                showInfo,
                hideToast
            }}
        >
            {children}
            <ToastComponent
                visible={toast.visible}
                type={toast.type}
                message={toast.message}
                onHide={hideToast}
                duration={duration}
                position={position}
            />
        </ToastContext.Provider>
    );
};

export const useToastGlobal = () => {
    const context = useContext(ToastContext);

    if (!context) {
        throw new Error('useToastGlobal deve ser usado dentro de um ToastProvider');
    }

    return context;
};

