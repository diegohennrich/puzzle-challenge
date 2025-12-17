import { useEffect, useState } from 'react';
import { useToastGlobal } from '../../../../Components/Toast';
import { useToast } from '../../../../Components/Toast/use-toast.hook';
import { INGREDIENTS_DATA } from '../../../../Data/ingredients.data';
import { IHogie } from '../../../../Services/hoagies/hoagies.interface';
import { CommentCreateUseCase } from '../../../../Usecase/Comments/comment-create.usecase';
import { HoagieDetailsUseCase } from '../../../../Usecase/Hoagies/hoagie-details.usecase';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuthStore } from '../../../../Stores/use-auth.store';


type HogieDetailsRouteParams = {
  HogieDetails: {
    hogieId: string;
  };
};
interface UseHogieDetailsProps {
  hogieDetailsUseCase: HoagieDetailsUseCase;
  commentCreateUseCase: CommentCreateUseCase;
   
}

interface IngredientWithImage {
  _id: string;
  name: string;
  image: any;
}

export const useHogieDetails = ({ hogieDetailsUseCase, commentCreateUseCase }: UseHogieDetailsProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hogie, setHogie] = useState<IHogie | null>(null);
  const [comment, setComment] = useState('');
  const { showToast } = useToast();
  const { showSuccess, showError } = useToastGlobal();
  const navigation = useNavigation();
  const route = useRoute();
  const hogieId = (route.params as { hogieId: string }).hogieId;
  const { user } = useAuthStore();


  const handleGoBack = () => {
    navigation.goBack();
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };



  const loadHogieDetails = async () => {
    try {
      setIsLoading(true);
      const result = await hogieDetailsUseCase.handle(hogieId);

      if (result.isSuccess && result.getValue()) {
        setHogie(result.getValue());
      } else {
        showError('Failed to load hoagie details');
      }
    } catch (error: any) {
      showError(error?.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const isOwnHoagie = (): boolean => {
    if (!hogie || !user) return false;
    return hogie.creator._id === user.id;
  };

  const handleAddComment = async () => {
    if (isOwnHoagie()) {
      showError('You cannot comment on your own hoagie');
      return;
    }

    if (!comment.trim()) {
      showError('Please enter a comment');
      return;
    }

    try {
      setIsSubmitting(true);
      const result = await commentCreateUseCase.handle({
        text: comment.trim(),
        hoagie: hogieId
      });

      if (result.isFailure) {
        showError(result.error?.message || 'Failed to add comment');
        return;
      }

  
  
      showSuccess('Comment added successfully!');
      setComment('');
      await loadHogieDetails();
    } catch (error: any) {
      showError(error?.message || 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getIngredientsWithImages = (): IngredientWithImage[] => {
    if (!hogie) return [];

    return hogie.ingredients.map(ingredient => {
      const ingredientData = INGREDIENTS_DATA.find(
        data => data.name.toLowerCase() === ingredient.name.toLowerCase()
      );

      return {
        _id: ingredient._id,
        name: ingredient.name,
        image: ingredientData?.image || require('../../../../Assets/Icons/sandwich.png')
      };
    });
  };

  useEffect(() => {
    loadHogieDetails();
  }, [hogieId]);

  return {
    isLoading,
    isSubmitting,
    hogie,
    comment,
    setComment,
    handleAddComment,
    ingredientsWithImages: getIngredientsWithImages(),
    refreshDetails: loadHogieDetails,
    handleGoBack,
    formatDate,
    isOwnHoagie: isOwnHoagie()
  };
};

