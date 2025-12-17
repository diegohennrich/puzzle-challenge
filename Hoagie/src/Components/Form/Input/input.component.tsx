import React, { forwardRef, useState } from 'react';
import { View, TextInput, Text, KeyboardTypeOptions, TextInputProps, TouchableOpacity } from 'react-native';

interface InputComponentProps extends TextInputProps {
    placeholder?: string;
    icon?: React.ReactNode;
    label?: string;
    className?: string;
    keyboardType?: KeyboardTypeOptions;
    error?: string;
    helperText?: string;
    onChangeText?: (text: string) => void;
    value?: string;
    rightIcon?: React.ReactNode;
    onRightIconClick?: () => void;
  }

const InputComponent = forwardRef<TextInput, InputComponentProps>(
  ({ placeholder, icon, label, className, keyboardType, error, helperText, onBlur, onFocus, onChangeText, value, rightIcon, onRightIconClick, ...rest }, ref) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleFocus = (e: any) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: any) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    const borderColor = error 
      ? 'border-red-500' 
      : isFocused 
        ? 'border-brown-100' 
        : 'border-gray-300';

    return (
      <View className={`w-full ${className}`}>
        {label && (
          <Text className="text-sm font-medium text-gray-700 mb-2">
            {label}
          </Text>
        )}
        <View className={`flex-row items-center border rounded-[8px] px-4 py-2 bg-white ${borderColor}`}>
          {icon && <View className="mr-4 w-5 h-5 justify-center items-center">{icon}</View>}
       
          <TextInput
            ref={ref}
            className="flex-1 text-base text-gray-800 h-[30px] py-0"
            placeholderTextColor="#666"
            placeholder={placeholder || 'Type your text'}
            onFocus={handleFocus}
            onBlur={handleBlur}
            keyboardType={keyboardType}
            value={value}
            onChangeText={onChangeText}
            textAlignVertical="center"
            {...rest}
          />
          {rightIcon && <TouchableOpacity className="mr-4 w-5 h-5 justify-center items-center" onPress={onRightIconClick} activeOpacity={0.7}>{rightIcon}</TouchableOpacity>}
        </View>
        {error && (
          <Text className="text-sm mt-1 text-red-500">
            {error}
          </Text>
        )}
        {!error && helperText && (
          <Text className="text-sm mt-1 text-gray-600">
            {helperText}
          </Text>
        )}
      </View>
    );
  }
);

InputComponent.displayName = 'InputComponent';

export { InputComponent };