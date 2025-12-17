import React, { FC } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Brand from '../../Assets/Icons/brand.png';

interface HogieCardProps {
  id: string;
  name: string;
  image?: string | null;
  date: Date | string;
  ingredients: string[];
  creatorName: string;
  
  rating: number; 
  onPress?: () => void;
}

const HogieCard: FC<HogieCardProps> = ({ 
  name, 
  image, 
  date, 
  ingredients,
  creatorName,

  rating,
  onPress 
}) => {
  
  const formatDate = (dateValue: Date | string): string => {
    const dateObj = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;
    return dateObj.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Text key={i} className="text-yellow-100 text-lg">★</Text>
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <Text key={i} className="text-yellow-100 text-lg">⯨</Text>
        );
      } else {
        stars.push(
          <Text key={i} className="text-gray-30 text-lg">★</Text>
        );
      }
    }
    return stars;
  };

  const displayIngredients = ingredients.slice(0, 3);
  const remainingCount = ingredients.length - displayIngredients.length;

  return (
    <TouchableOpacity 
      activeOpacity={0.7} 
      onPress={onPress}
      className="bg-white rounded-2xl shadow-lg mb-4 mx-4 overflow-hidden"
    >
      {/* Imagem do Hogie */}
      <View className="relative">
        <Image 
          source={image ? { uri: image } : Brand}
          className="w-full h-48"
          resizeMode="cover"
        />
        <View className="absolute top-3 right-3 bg-brown-50 px-3 py-1 rounded-full">
          <Text className="text-white text-xs font-semibold">
            {formatDate(date)}
          </Text>
        </View>
      </View>

      {/* Conteúdo do Card */}
      <View className="p-4">
        {/* Nome do Hogie */}
        <Text className="text-brown-100 text-xl font-bold mb-3">
          {name}
        </Text>

        {/* Ingredientes */}
        <View className="flex-row flex-wrap gap-2 mb-4">
          {displayIngredients.map((ingredient, index) => (
            <View 
              key={index}
              className="bg-green-100 px-3 py-1 rounded-full"
            >
              <Text className="text-white text-xs font-medium">
                {ingredient}
              </Text>
            </View>
          ))}
          
          {remainingCount > 0 && (
            <View className="bg-gray-30 px-3 py-1 rounded-full">
              <Text className="text-brown-100 text-xs font-medium">
                +{remainingCount} more
              </Text>
            </View>
          )}
        </View>

    
        <View className="h-[1px] bg-gray-30 mb-3" />

      
        <View className="flex-row items-center justify-between">
         
          <View className="flex-row items-center gap-2">
           
            <View>
              <Text className="text-gray-30 text-xs">Created by</Text>
              <Text className="text-brown-100 text-sm font-semibold">
                {creatorName}
              </Text>
            </View>
          </View>

          {/* Rating com Estrelas */}
          <View className="flex-row items-center gap-1">
            {renderStars()}
            <Text className="text-brown-100 text-sm font-semibold ml-1">
              {rating.toFixed(1)}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export { HogieCard };
export type { HogieCardProps };