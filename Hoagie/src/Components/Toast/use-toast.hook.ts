import { useState, useCallback } from 'react';

type ToastType = 'success' | 'info' | 'warning' | 'error';

interface ToastState {
    visible: boolean;
    type: ToastType;
    message: string;
}

interface ShowToastParams {
    type: ToastType;
    message: string;
}

export const useToast = () => {
    const [toast, setToast] = useState<ToastState>({
        visible: false,
        type: 'info',
        message: ''
    });

    const showToast = useCallback(({ type, message }: ShowToastParams) => {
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
        showToast({ type: 'success', message });
    }, [showToast]);

    const showError = useCallback((message: string) => {
        showToast({ type: 'error', message });
    }, [showToast]);

    const showWarning = useCallback((message: string) => {
        showToast({ type: 'warning', message });
    }, [showToast]);

    const showInfo = useCallback((message: string) => {
        showToast({ type: 'info', message });
    }, [showToast]);

    return {
        toast,
        showToast,
        hideToast,
        showSuccess,
        showError,
        showWarning,
        showInfo
    };
};

