import { TouchableOpacity, TouchableOpacityProps, Text } from "react-native";

interface ButtonComponentProps extends TouchableOpacityProps {
    title: string;
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
}

const ButtonComponent: React.FC<ButtonComponentProps> = ({ 
    title, 
    variant = 'primary',
    size = 'md',
    className = '',
    ...props 
}) => {
    const baseClasses = "rounded-lg items-center justify-center";
    
    const variantClasses = {
        primary: "bg-brown-50 active:bg-brown-100",
        secondary: "bg-brown-100 active:bg-brown-200",
        outline: "border-2 border-brown-50 bg-transparent"
    };
    
    const sizeClasses = {
        sm: "px-3 py-2",
        md: "px-4 py-3",
        lg: "px-6 py-4"
    };
    
    const textClasses = {
        primary: "text-white font-semibold",
        secondary: "text-brown-100 font-semibold",
        outline: "text-brown-50 font-semibold"
    };
    
    const textSizeClasses = {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg"
    };

    return (
        <TouchableOpacity 
            className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
            {...props}
            activeOpacity={0.7}
        >
            <Text className={`${textClasses[variant]} ${textSizeClasses[size]}`}>
                {title}
            </Text>
        </TouchableOpacity>
    )
}

export { ButtonComponent };