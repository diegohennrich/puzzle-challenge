import React, { FC, useEffect, useRef } from 'react';
import { View, Text, Animated, Dimensions, TouchableOpacity } from 'react-native';
import { CheckCircle, Info, AlertTriangle, XCircle, X } from 'lucide-react-native';

type ToastType = 'success' | 'info' | 'warning' | 'error';

interface ToastComponentProps {
    visible: boolean;
    type: ToastType;
    message: string;
    duration?: number;
    onHide?: () => void;
    position?: 'top' | 'bottom';
}

const ToastComponent: FC<ToastComponentProps> = ({
    visible,
    type,
    message,
    duration = 3000,
    onHide,
    position = 'top'
}) => {
    const translateY = useRef(new Animated.Value(position === 'top' ? -100 : 100)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const getToastConfig = () => {
        switch (type) {
            case 'success':
                return {
                    icon: CheckCircle,
                    bgColor: 'bg-green-50',
                    borderColor: 'border-green-400',
                    textColor: 'text-green-800',
                    iconColor: '#16a34a'
                };
            case 'info':
                return {
                    icon: Info,
                    bgColor: 'bg-blue-50',
                    borderColor: 'border-blue-400',
                    textColor: 'text-blue-800',
                    iconColor: '#2563eb'
                };
            case 'warning':
                return {
                    icon: AlertTriangle,
                    bgColor: 'bg-yellow-50',
                    borderColor: 'border-yellow-400',
                    textColor: 'text-yellow-800',
                    iconColor: '#ca8a04'
                };
            case 'error':
                return {
                    icon: XCircle,
                    bgColor: 'bg-red-50',
                    borderColor: 'border-red-400',
                    textColor: 'text-red-800',
                    iconColor: '#dc2626'
                };
        }
    };

    const config = getToastConfig();
    const Icon = config.icon;

    useEffect(() => {
        if (visible) {
            // Limpa timeout anterior se existir
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }

            // Animação de entrada
            Animated.parallel([
                Animated.timing(translateY, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                })
            ]).start();

            // Auto hide após duration
            if (duration > 0) {
                timeoutRef.current = setTimeout(() => {
                    handleHide();
                }, duration);
            }
        } else {
            handleHide();
        }

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [visible]);

    const handleHide = () => {
        Animated.parallel([
            Animated.timing(translateY, {
                toValue: position === 'top' ? -100 : 100,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(opacity, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            })
        ]).start(() => {
            if (onHide) {
                onHide();
            }
        });
    };

    const handleClose = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        handleHide();
    };

    if (!visible) {
        return null;
    }

    const screenWidth = Dimensions.get('window').width;
    const positionStyle = position === 'top' 
        ? { top: 50 } 
        : { bottom: 50 };

    return (
        <Animated.View
            style={[
                {
                    position: 'absolute',
                    left: 16,
                    right: 16,
                    zIndex: 9999,
                    opacity: opacity,
                    transform: [{ translateY }],
                },
                positionStyle
            ]}
        >
            <View 
                className={`${config.bgColor} ${config.borderColor} border-l-4 rounded-lg p-4 shadow-lg flex-row items-center justify-between`}
                style={{
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.25,
                    shadowRadius: 3.84,
                    elevation: 5,
                }}
            >
                <View className="flex-row items-center flex-1">
                    <Icon size={24} color={config.iconColor} />
                    <Text 
                        className={`${config.textColor} font-medium ml-3 flex-1`}
                        numberOfLines={2}
                    >
                        {message}
                    </Text>
                </View>
                
                <TouchableOpacity 
                    onPress={handleClose}
                    className="ml-2 p-1"
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                    <X size={20} color={config.iconColor} />
                </TouchableOpacity>
            </View>
        </Animated.View>
    );
};

export { ToastComponent };

