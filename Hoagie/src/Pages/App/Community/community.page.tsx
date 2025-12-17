import React, { FC } from 'react';
import { View, Text, FlatList, RefreshControl, Image } from 'react-native';
import { HeaderComponent } from '../../../Components/Header/header.component';
import { LoaderComponent } from '../../../Components/Loader/loader.component';
import { HogieCard } from '../../../Components/HogieCard/hogie-card.component';
import { useCommunity } from './use-community.hook';
import { hoagieCommunityListUseCase } from '../../../Container/container';
import { IHogie } from '../../../Services/hoagies/hoagies.interface';

const CommunityPage: FC = () => {
  
  const { 
    loading, 
    hoagies, 
    refreshing, 
    handleRefresh, 
    handleHogiePress 
  } = useCommunity({ hoagieCommunityListUseCase });

  const renderHogieCard = ({ item }: { item: IHogie }) => {
    // Calculate average rating from comments (simple example - can be improved)
    const rating = item.comments.length > 0 ? Math.min(5, 3 + item.comments.length * 0.2) : 3.0;
    
    return (
      <HogieCard
        id={item._id}
        name={item.name}
        image={item.picture}
        date={item.createdAt}
        ingredients={item.ingredients.map(ing => ing.name)}
        creatorName={item?.creator?.name || ''}
        rating={rating}
        onPress={() => handleHogiePress(item._id)}
      />
    );
  };

  return (
    <View className="flex-1 bg-gray-100">
      {loading && !refreshing && <LoaderComponent />}
      <HeaderComponent />

      {!loading && hoagies.length === 0 ? (
        <View className="flex-1 items-center justify-center p-4">
          <Image 
            source={require('../../../Assets/Icons/sandwich.png')} 
            style={{ width: 100, height: 100, marginBottom: 16 }}
            resizeMode="contain"
          />
          <Text className="text-brown-100 text-2xl font-bold mb-2 text-center">
            No Community Hoagies Yet
          </Text>
          <Text className="text-gray-500 text-center">
            Be the first to share your creation with the community!
          </Text>
        </View>
      ) : (
        <FlatList
          data={hoagies}
          renderItem={renderHogieCard}
          keyExtractor={(item) => item._id}
          contentContainerStyle={{ paddingVertical: 16 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
            />
          }
          ListEmptyComponent={
            !loading ? (
              <View className="flex-1 items-center justify-center p-4">
                <Text className="text-gray-500 text-center">
                  No hoagies found in the community
                </Text>
              </View>
            ) : null
          }
        />
      )}
    </View>
  );
};

export { CommunityPage };
