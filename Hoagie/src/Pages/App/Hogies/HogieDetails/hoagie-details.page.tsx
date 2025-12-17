import React, { FC } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput, RefreshControl } from 'react-native';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { HeaderComponent } from '../../../../Components/Header/header.component';
import { LoaderComponent } from '../../../../Components/Loader/loader.component';
import { BackButton } from '../../../../Components/BackButton/back-button.component';
import { useHogieDetails } from './use-hoagie-details.hook';
import { commentCreateUseCase, hogieDetailsUseCase } from '../../../../Container/container';
import Brand from '../../../../Assets/Icons/brand.png';


const HogieDetailsPage: FC = () => {
 
  const {
    isLoading,
    isSubmitting,
    hogie,
    comment,
    setComment,
    handleAddComment,
    ingredientsWithImages,
    refreshDetails,
    handleGoBack,
    formatDate,
    isOwnHoagie
  } = useHogieDetails({ hogieDetailsUseCase, commentCreateUseCase });

  if (isLoading && !hogie) {
    return (
      <View className="flex-1 bg-gray-100">
        <LoaderComponent />
      </View>
    );
  }

  if (!hogie) {
    return (
      <View className="flex-1 bg-gray-100">
        <HeaderComponent />
        <View className="flex-1 items-center justify-center p-4">
          <Text className="text-gray-500 text-center">
            Hoagie not found
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      {isSubmitting && <LoaderComponent />}
      <HeaderComponent />
      <BackButton handleGoBack={handleGoBack} />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={refreshDetails} />
        }
      >
        {/* Hoagie Image */}
        <View className="relative">
          <Image
            source={hogie.picture ? { uri: hogie.picture } : Brand}
            style={{ width: '100%', height: 300 }}
            resizeMode="cover"
          />
          <View className="absolute bottom-0 left-0 right-0 bg-black/75 p-4">
            <Text className="text-white text-3xl font-bold mb-1">
              {hogie.name}
            </Text>
            <Text className="text-white/90 text-sm">
              Created by {hogie.creator.name}
            </Text>
          </View>
        </View>

        <View className="p-5">
          {/* Ingredients Section */}
          <View className="mb-6">
            <Text className="text-xl font-bold text-brown-100 mb-4">
              Ingredients
            </Text>
            
            {ingredientsWithImages.length > 0 ? (
              <View className="bg-white rounded-xl p-4 shadow-sm">
                {ingredientsWithImages.map((ingredient, index) => (
                  <View
                    key={ingredient._id}
                    className={`flex-row items-center py-3 ${
                      index !== ingredientsWithImages.length - 1 ? 'border-b border-gray-200' : ''
                    }`}
                  >
                    <Image
                      source={ingredient.image}
                      style={{ width: 48, height: 48, marginRight: 12 }}
                      resizeMode="contain"
                    />
                    <Text className="text-gray-800 font-medium text-base">
                      {ingredient.name}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <View className="bg-white rounded-xl p-6 items-center">
                <Text className="text-gray-400 text-center">
                  No ingredients listed
                </Text>
              </View>
            )}
          </View>

          {/* Comments Section */}
          <View className="mb-6">
            <Text className="text-xl font-bold text-brown-100 mb-4">
              Comments ({hogie.comments.length})
            </Text>

            {/* Add Comment Input */}
            <View className="bg-white rounded-xl p-4 mb-4 shadow-sm">
              {isOwnHoagie ? (
                <View className="bg-gray-50 rounded-lg p-4 items-center">
                  <Text className="text-gray-500 text-center">
                    You cannot comment on your own hoagie
                  </Text>
                </View>
              ) : (
                <>
                  <TextInput
                    className="bg-gray-50 rounded-lg p-3 mb-3 text-gray-800"
                    placeholder="Write a comment..."
                    placeholderTextColor="#9CA3AF"
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                    value={comment}
                    onChangeText={setComment}
                    maxLength={500}
                  />
                  <TouchableOpacity
                    onPress={handleAddComment}
                    disabled={isSubmitting || !comment.trim()}
                    className={`py-3 px-6 rounded-lg items-center ${
                      isSubmitting || !comment.trim() ? 'bg-gray-300' : 'bg-brown-50'
                    }`}
                  >
                    <Text className="text-white font-semibold">
                      {isSubmitting ? 'Posting...' : 'Post Comment'}
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            </View>

            {/* Comments List */}
            {hogie.comments.length > 0 ? (
              <View className="bg-white rounded-xl shadow-sm overflow-hidden">
                {hogie.comments.map((commentItem, index) => (
                  <View
                    key={commentItem._id}
                    className={`p-4 ${
                      index !== hogie.comments.length - 1 ? 'border-b border-gray-200' : ''
                    }`}
                  >
                    <View className="flex-row items-center mb-2">
                      <View className="bg-brown-50 w-8 h-8 rounded-full items-center justify-center mr-2">
                        <Text className="text-white font-bold text-sm">
                          {commentItem.user.name.charAt(0).toUpperCase()}
                        </Text>
                      </View>
                      <View className="flex-1">
                        <Text className="text-xs text-gray-500">
                          {formatDate(commentItem.createdAt)}
                        </Text>
                      </View>
                    </View>
                    <Text className="text-gray-800 leading-5 ml-10">
                      {commentItem.text}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <View className="bg-white rounded-xl p-6 items-center">
                <Text className="text-gray-400 text-center">
                  No comments yet.{'\n'}
                  Be the first to comment!
                </Text>
              </View>
            )}
          </View>

          {/* Hoagie Info */}
          <View className="bg-white rounded-xl p-4 shadow-sm mb-6">
            <Text className="text-gray-500 text-xs mb-1">Created on</Text>
            <Text className="text-gray-800 font-medium">
              {formatDate(hogie.createdAt)}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export { HogieDetailsPage };

