import React, { FC } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { HeaderComponent } from '../../../../Components/Header/header.component';
import { LoaderComponent } from '../../../../Components/Loader/loader.component';
import { InputComponent } from '../../../../Components/Form/Input/input.component';
import { ButtonComponent } from '../../../../Components/Form/Button/button-component';
import { IngredientModal } from '../../../../Components/IngredientModal/ingredient-modal.component';
import { useHogieForm } from './use-hogie-form.hook';
import { hoagieCreateUseCase, ingredientsListUseCase } from '../../../../Container/container';

const HogieFormPage: FC = () => {
  const { 
    isLoading,
   
    hogieImage,
    pickImage,
    selectedIngredients,
    availableIngredients,
    removeIngredient,
    isIngredientModalVisible,
    openIngredientModal,
    closeIngredientModal,
    addIngredient,
    handleAction,
    handleSubmit,
    control,
    errors,
    Controller
  } = useHogieForm({ hoagieCreateUseCase, ingredientsListUseCase });

  return (
    <View className="flex-1 bg-gray-100">
      {isLoading && <LoaderComponent />}
      <HeaderComponent />

      <ScrollView 
        className="flex-1"
        contentContainerStyle={{ padding: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hogie Name */}
        <View className="mb-6">
        <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }) => (
                  <InputComponent
                      label="Hogie Name"
                      
                      placeholder="Ex: Special Bacon Hogie"
                      autoCapitalize="none"
                      autoCorrect={false}
                      className="mb-4"
                      error={errors.name?.message}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                  />
              )}
          />
        </View>

        {/* Hogie Image */}
        <View className="mb-6">
          <Text className="text-sm font-medium text-gray-700 mb-2">
            Hogie Image
          </Text>
          <TouchableOpacity
            onPress={pickImage}
            className="bg-white border-2 border-dashed border-gray-300 rounded-xl p-6 items-center justify-center min-h-[200px]"
            activeOpacity={0.7}
          >
            {hogieImage ? (
              <Image 
                source={{ uri: hogieImage }}
                style={{ width: '100%', height: 192, borderRadius: 8 }}
                resizeMode="cover"
              />
            ) : (
              <View className="items-center">
                <Image 
                  source={require('../../../../Assets/Icons/sandwich.png')}
                  style={{ width: 80, height: 80, marginBottom: 12, opacity: 0.4 }}
                  resizeMode="contain"
                />
                <Text className="text-gray-500 font-medium">
                  Tap to add a photo
                </Text>
              </View>
            )}
          </TouchableOpacity>
          {hogieImage && (
            <TouchableOpacity
              onPress={pickImage}
              className="mt-2"
            >
              <Text className="text-brown-50 text-center font-medium">
                Change image
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Ingredients */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-sm font-medium text-gray-700">
              Ingredients
            </Text>
            <TouchableOpacity onPress={openIngredientModal}>
              <Text className="text-brown-50 font-semibold">
                + Add
              </Text>
            </TouchableOpacity>
          </View>

          {selectedIngredients.length > 0 ? (
            <View className="bg-white rounded-xl p-4">
              {selectedIngredients.map((ingredient, index) => (
                <View 
                  key={ingredient.id}
                  className={`flex-row items-center justify-between py-3 ${
                    index !== selectedIngredients.length - 1 ? 'border-b border-gray-200' : ''
                  }`}
                >
                  <View className="flex-row items-center flex-1">
                    <Image 
                      source={ingredient.image}
                      style={{ width: 48, height: 48, marginRight: 12 }}
                      resizeMode="contain"
                    />
                    <Text className="text-gray-800 font-medium flex-1">
                      {ingredient.name}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => removeIngredient(ingredient.id)}
                    className="bg-red-50 rounded-full w-8 h-8 items-center justify-center"
                  >
                    <Text className="text-red-600 font-bold">×</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          ) : (
            <View className="bg-white rounded-xl p-6 items-center border-2 border-dashed border-gray-300">
              <Text className="text-gray-400 text-center">
                No ingredients added yet.{'\n'}
                Tap "Add" to get started!
              </Text>
            </View>
          )}
        </View>

        {/* Save Button */}
        <View className="mb-8">
          <TouchableOpacity
            onPress={handleSubmit(handleAction)}
            disabled={isLoading}
            className={`py-4 px-6 rounded-lg flex-row items-center justify-center mb-6 ${isLoading ? 'bg-gray-400' : 'bg-brown-100 active:bg-brown-100'}`}
          >
            <Text className="text-white font-semibold text-base mr-2">
              Create Hogie
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal de Ingredientes */}
      <IngredientModal
        visible={isIngredientModalVisible}
        onClose={closeIngredientModal}
        onSelectIngredient={addIngredient}
        ingredients={availableIngredients}
        selectedIngredients={selectedIngredients}
      />
    </View>
  );
};

export { HogieFormPage };
