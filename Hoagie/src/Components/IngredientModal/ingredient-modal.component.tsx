import React, { FC, useRef, useState } from 'react';
import { View, Modal, Text, TouchableOpacity, FlatList, Image, Dimensions } from 'react-native';
import { Ingredient } from '../../Pages/App/Hogies/HogieForm/use-hogie-form.hook';
import Lettuce from '../../Assets/Icons/Ingredients/lettuce.png';

interface IngredientModalProps {
    visible: boolean;
    onClose: () => void;
    onSelectIngredient: (ingredient: Ingredient) => void;
    ingredients: Ingredient[];
    selectedIngredients?: Ingredient[];
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ITEM_WIDTH = SCREEN_WIDTH * 0.8;

const IngredientModal: FC<IngredientModalProps> = ({
    visible,
    onClose,
    onSelectIngredient,
    ingredients,
    selectedIngredients = []
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef<FlatList>(null);

    // Filter out already selected ingredients
    const availableIngredients = ingredients.filter(
        ingredient => !selectedIngredients.find(selected => selected.id === ingredient.id)
    );

    const handleSelectIngredient = () => {
        onSelectIngredient(availableIngredients[currentIndex]);
        onClose();
    };

    const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index || 0);
        }
    }).current;

    const viewabilityConfig = useRef({
        itemVisiblePercentThreshold: 50
    }).current;

    const renderIngredient = ({ item }: { item: Ingredient }) => {
    
        return (
            <View 
                style={{ width: ITEM_WIDTH }}
                className="items-center justify-center px-4"
            >
                <View className="bg-white rounded-2xl p-6 items-center shadow-sm w-full mb-3">
                    <View 
                        className="bg-gray-100 rounded-xl mb-4"
                        style={{ padding: 32, width: 224, height: 224, justifyContent: 'center', alignItems: 'center' }}
                    >
                        <Image 
                            source={item.image}
                            style={{ width: 160, height: 160 }}
                            resizeMode="contain"
                        />
                    </View>
                    <Text className="text-2xl font-bold text-gray-800 text-center">
                        {item.name}
                    </Text>
                </View>
            </View>
        );
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <View className="flex-1 bg-black/50 justify-center items-center">
                <View className="bg-white rounded-3xl w-11/12  overflow-hidden">
                    {/* Header */}
                    <View className="bg-brown-50 px-6 py-4">
                        <Text className="text-white text-xl font-bold text-center">
                            Choose an Ingredient
                        </Text>
                    </View>

                    {/* Content */}
                    <View className="py-8 bg-brown-30">
                        {availableIngredients.length > 0 ? (
                            <>
                                <FlatList
                                    ref={flatListRef}
                                    data={availableIngredients}
                                    renderItem={renderIngredient}
                                    keyExtractor={(item) => item.id}
                                    horizontal
                                    pagingEnabled
                                    showsHorizontalScrollIndicator={false}
                                    snapToInterval={ITEM_WIDTH}
                                    decelerationRate="fast"
                                    onViewableItemsChanged={onViewableItemsChanged}
                                    viewabilityConfig={viewabilityConfig}
                                    contentContainerStyle={{
                                        paddingHorizontal: (SCREEN_WIDTH - ITEM_WIDTH) / 2
                                    }}
                                />

                                {/* Indicators */}
                                <View className="flex-row justify-center mt-6">
                                    {availableIngredients.map((_, index) => (
                                        <View
                                            key={index}
                                            className={`h-2 w-2 rounded-full mx-1 ${
                                                index === currentIndex ? 'bg-brown-50' : 'bg-gray-300'
                                            }`}
                                        />
                                    ))}
                                </View>
                            </>
                        ) : (
                            <View className="py-12 px-6">
                                <Text className="text-gray-500 text-center text-lg">
                                    All ingredients have been added! 🎉
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Actions */}
                    <View className="px-6 pb-6 gap-3">
                        {availableIngredients.length > 0 && (
                            <TouchableOpacity
                                onPress={handleSelectIngredient}
                                className="bg-brown-50 py-4 rounded-xl active:bg-brown-100"
                                activeOpacity={0.7}
                            >
                                <Text className="text-white text-center font-bold text-lg">
                                    Add Ingredient
                                </Text>
                            </TouchableOpacity>
                        )}

                        <TouchableOpacity
                            onPress={onClose}
                            className="bg-gray-200 py-4 rounded-xl active:bg-gray-300"
                            activeOpacity={0.7}
                        >
                            <Text className="text-gray-700 text-center font-bold text-lg">
                                {availableIngredients.length > 0 ? 'Cancel' : 'Close'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export { IngredientModal };

