import { useEffect, useState } from "react";
import { Alert, Platform } from "react-native";
import { launchImageLibrary, ImagePickerResponse } from 'react-native-image-picker';
import * as Yup from 'yup';
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import { hoagieCreateUseCase } from "../../../../Container/container";
import { useToastGlobal } from "../../../../Components/Toast";
import { useNavigation } from "@react-navigation/native";
import { HoagieCreateUseCase } from "../../../../Usecase/Hoagies/hoagie-create.usecase";
import { IngredientsListUseCase } from "../../../../Usecase/Ingredients/ingredient-list.usecase";
import { INGREDIENTS_DATA } from "../../../../Data/ingredients.data";

export interface Ingredient {
    id: string;
    name: string;
    image: any;
}

const HogieFormSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
});

interface IHogieFormForm {
    name: string;
    
}

interface IUseHogieFormProps {
    hoagieCreateUseCase: HoagieCreateUseCase;
    ingredientsListUseCase: IngredientsListUseCase;
}

export function useHogieForm({ hoagieCreateUseCase, ingredientsListUseCase }: IUseHogieFormProps) {
    const [isLoading, setIsLoading] = useState(false);
   
    const [hogieImage, setHogieImage] = useState<string | null>(null);
    const [selectedIngredients, setSelectedIngredients] = useState<Ingredient[]>([]);
    const [availableIngredients, setAvailableIngredients] = useState<Ingredient[]>([]);
    const [isIngredientModalVisible, setIsIngredientModalVisible] = useState(false);
    const navigation = useNavigation();

    const { showSuccess, showError, showWarning } = useToastGlobal();

    const pickImage = async () => {
        const result = await launchImageLibrary({
            mediaType: 'photo',
            quality: 1,
            selectionLimit: 1,
        });

        if (result.didCancel) {
            return;
        }

        if (result.errorCode) {
            Alert.alert('Error', result.errorMessage || 'Error selecting image');
            return;
        }

        if (result.assets && result.assets.length > 0) {
            setHogieImage(result.assets[0].uri || null);
        }
    };

    const addIngredient = (ingredient: Ingredient) => {
        if (!selectedIngredients.find(i => i.id === ingredient.id)) {
            setSelectedIngredients([...selectedIngredients, ingredient]);
        }
    };

    const removeIngredient = (ingredientId: string) => {
        setSelectedIngredients(selectedIngredients.filter(i => i.id !== ingredientId));
    };

    const openIngredientModal = () => {
        setIsIngredientModalVisible(true);
    };

    const closeIngredientModal = () => {
        setIsIngredientModalVisible(false);
    };


    const { register, handleSubmit, formState: { errors }, control, setValue } = useForm<IHogieFormForm>({
        resolver: yupResolver(HogieFormSchema) as any,
        defaultValues: {
            name: "",
        },
    });

    const handleAction: SubmitHandler<IHogieFormForm> = async (values) => {
   
        if(!selectedIngredients?.length) {
            showError('Please add at least one ingredient');
            return;
        }
       setIsLoading(true);
        try {
            const form = new FormData()
            form.append('name', values.name)
            console.log("calling: ");
            
       
            const imageFile = {
                uri: hogieImage,
                type: 'image/jpeg',
                name: 'hogie.jpg',
            };
            form.append('image', imageFile as any);
            
   
            selectedIngredients.forEach(ingredient => {
                form.append('ingredients', ingredient.id);
            });
            
            const response =   await hoagieCreateUseCase.handle(form);

            if (response.isFailure){
                showError(response.error?.message || 'Error creating account');
                return;
            }

            showSuccess('Hogie created successfully');

            navigation.navigate('MyHogiesList' as never);

   

        } catch (error) {
            console.log("error: ", error);
            
        } finally {
            setIsLoading(false);
        }
        
  
    }

    const handleLoadIngredients = async () => {
        try {
            const response = await ingredientsListUseCase.handle('1');
            if (response.isFailure){
                showError(response.error?.message || 'Error loading ingredients');
                return;
            }

            const result = response.getValue();
            console.log("result: ", result);
            
            if(result !== null) {
                setAvailableIngredients(result.data.map(ingredient => {
                    const localIngredient = INGREDIENTS_DATA.find(
                        item => item.name.toLowerCase() === ingredient.name.toLowerCase()
                    );
                    return {
                        id: ingredient._id,
                        name: ingredient.name,
                        image: localIngredient?.image,
                    };
                }));
            }
            
            
        } catch (error) {
            console.log("error: ", error);
        } finally {
            setIsLoading(false);
        }

    }

    useEffect(() => {
        handleLoadIngredients();
    }, []);


    return {
        isLoading,
        hogieImage,
        pickImage,
        selectedIngredients,
        availableIngredients,
        addIngredient,
        removeIngredient,
        isIngredientModalVisible,
        openIngredientModal,
        closeIngredientModal,
        handleAction,
        handleSubmit,
        control,
        errors,
        Controller
    };
}