import React from "react";
import { ActivityIndicator, View, Modal } from "react-native";

interface LoaderComponentProps {
    visible?: boolean;
}

const LoaderComponent = ({ visible = true }: LoaderComponentProps) => {
    return (
        <Modal
            transparent={true}
            animationType="fade"
            visible={visible}
            statusBarTranslucent={true}
        >
            <View className="flex-1 justify-center items-center bg-black/50">
                <View className="bg-white rounded-lg p-6 shadow-lg">
                    <ActivityIndicator size="large" color="#7C3AED" />
                </View>
            </View>
        </Modal>
    );
};

export { LoaderComponent };