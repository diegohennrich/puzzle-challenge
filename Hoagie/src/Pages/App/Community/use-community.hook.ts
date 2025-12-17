import { useCallback, useEffect, useState } from "react";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { IHogie } from "../../../Services/hoagies/hoagies.interface";
import { HoagieCommunityListUseCase } from "../../../Usecase/Hoagies/hoagie-community-list.usecase";
import { useToastGlobal } from "../../../Components/Toast";

interface UseCommunityProps {
  hoagieCommunityListUseCase: HoagieCommunityListUseCase;
}

export function useCommunity({ hoagieCommunityListUseCase }: UseCommunityProps) {
    const [loading, setLoading] = useState(false);
    const [hoagies, setHoagies] = useState<IHogie[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [refreshing, setRefreshing] = useState(false);
    const navigation = useNavigation();
    const { showError } = useToastGlobal();

    const loadCommunityHoagies = async (page: number = 1, isRefreshing: boolean = false) => {
      try {
        if (isRefreshing) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        const result = await hoagieCommunityListUseCase.handle(page.toString());

        if (result.isSuccess && result.getValue()) {
          const data = result.getValue();
          if (data) {
            setHoagies(data.data);
            setCurrentPage(data.page);
            setTotalPages(data.totalPages);
          }
        } else {
          showError('Failed to load community hoagies');
        }
      } catch (error: any) {
        showError(error?.message || 'An error occurred');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    };

    const handleRefresh = () => {
      loadCommunityHoagies(1, true);
    };

    const handleHogiePress = (hogieId: string) => {
      (navigation as any).navigate('CommunityHogieDetails', { hogieId });
    };

    useFocusEffect(
      useCallback(() => {
        handleRefresh();
  
      }, [])
  );


    return {
     loading,
     hoagies,
     refreshing,
     handleRefresh,
     handleHogiePress
    }
}