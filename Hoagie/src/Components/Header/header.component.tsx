import { NavigationProp, useNavigation } from '@react-navigation/native';
import React, { FC, useState } from 'react';
import { Image, SafeAreaView, StatusBar, Text, Touchable, TouchableOpacity, View } from 'react-native';
import Brand from '../../Assets/Icons/brand.png';
import { useAuthStore } from '../../Stores/use-auth.store';
import { capitalizeFirstLetter } from '../../Shared/Utils/capitalize.utils';
import { LogOut } from 'lucide-react-native';

const HeaderComponent: FC = () => {
  const { user, logout } = useAuthStore();

 

  
  return (
    <SafeAreaView className="bg-brown-50">
      <StatusBar
        barStyle="light-content"
        backgroundColor="#ef4444" 
      />
 
      <View className="h-[70px] px-4 flex mt-5 flex-row items-center">
        <View >
          <Image source={Brand} className="w-[100px] h-[80px]" resizeMode="contain" />
        </View>
        <View className="flex-1 items-center px- ">
          <Text 
            numberOfLines={1} 
            adjustsFontSizeToFit 
            ellipsizeMode="tail"
            className="text-white font-semibold text-lg"
          >
            Hello, {capitalizeFirstLetter(user?.name)}
          </Text>
        </View>
        <View className=" w-[40px] items-end justify-center">
          <TouchableOpacity onPress={logout}>
            <LogOut size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>


     
    </SafeAreaView>
  );
};

export { HeaderComponent };
