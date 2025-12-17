import { FC } from "react";
import { View, Image } from "react-native";
import Brand from "../../Assets/Icons/brand.png";


const HeaderAuthComponent: FC = () => {
    return (
        <View className="bg-gradient-to-r from-brown-50 to-brown-100 p-6 pt-0 pb-1">
            <View className="items-center">
                
                <Image source={Brand} className="w-[250px] h-[200px]" resizeMode="contain" />
                
            </View>
        </View>
    );
};

export { HeaderAuthComponent };