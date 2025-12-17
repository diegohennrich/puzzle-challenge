import { FC } from "react";
import Sandwich from '../../Assets/Icons/sandwich.png';
import { Button, Image, Text, View } from "react-native";
import { ButtonComponent } from "../Form/Button/button-component";
import { useNavigation } from "@react-navigation/native";

interface HogiePlaceholderProps {
    onPress?: () => void;
}

const HogiePlaceholder: FC<HogiePlaceholderProps> = ({ onPress }) => {
    const navigation = useNavigation();

    const handleCreatePress = () => {
        if (onPress) {
            onPress();
        } else {
            navigation.navigate('HogieForm' as never);
        }
    };

    return (
        <View className="flex-1 items-center justify-center">
            <Image source={Sandwich} className="w-[100px] h-[100px]" resizeMode="contain" />
            <Text className="text-brown-100 text-2xl font-bold">No Hogies yet</Text>
            <Text className="text-brown-100 text-md">Create your first Hogie</Text>
            <ButtonComponent 
                title="Create Hogie" 
                className="mt-4" 
                onPress={handleCreatePress} 
                variant="primary" 
                size="md" 
            />
        </View>
    );
};

export { HogiePlaceholder };