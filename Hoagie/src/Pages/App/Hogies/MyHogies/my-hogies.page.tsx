import React, { FC } from 'react';
import { View, FlatList, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { HeaderComponent } from '../../../../Components/Header/header.component';
import { LoaderComponent } from '../../../../Components/Loader/loader.component';
import { HogieCard } from '../../../../Components/HogieCard/hogie-card.component';
import { useNavigation } from '@react-navigation/native';
import { Plus } from 'lucide-react-native';

import { useMyHogies } from './use-my-hogies.hook';
import { HogiePlaceholder } from '../../../../Components/HogiePlaceholder/hogie-placeholder.component';
import { hoagiesListUseCase } from '../../../../Container/container';



const MyHogiesPage: FC = () => {
  const navigation = useNavigation();
  const { isLoading, isLoadingMore, hogies, handleLoadMore, handleRefresh, hasMore } = useMyHogies({ hoagiesListUseCase });

  const handleHogiePress = (id: string) => {
    (navigation as any).navigate('HogieDetails', { hogieId: id });
  };

  const handleCreateHogie = () => {
    navigation.navigate('HogieForm' as never);
  };

  return (
    <View className="flex-1 bg-gray-100">
      {isLoading && <LoaderComponent />}
      <HeaderComponent />

      {hogies.length === 0 && <HogiePlaceholder onPress={handleCreateHogie} />}

      {hogies.length > 0 && (
        <FlatList
          data={hogies}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <HogieCard
              id={item._id}
              name={item.name}
              image={item.picture}
              date={item.createdAt}
              ingredients={item.ingredients.map(ingredient => ingredient.name)}
              creatorName={item.creator.name}
              
              rating={5}
              onPress={() => handleHogiePress(item._id)}
            />
          )}
          contentContainerStyle={{ paddingVertical: 16 }}
          showsVerticalScrollIndicator={false}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          refreshing={isLoading}
          onRefresh={handleRefresh}
          ListFooterComponent={
            isLoadingMore ? (
              <View className="py-4 items-center">
                <ActivityIndicator size="small" color="#8B4513" />
              </View>
            ) : null
          }
        />
      )}

      {hogies.length > 0 && (
        <TouchableOpacity
          onPress={handleCreateHogie}
          className="absolute bottom-6 right-6 bg-brown-50 w-16 h-16 rounded-full items-center justify-center shadow-lg active:bg-brown-100"
          activeOpacity={0.8}
        >
          <Plus color="white" size={32} strokeWidth={2.5} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export { MyHogiesPage };
