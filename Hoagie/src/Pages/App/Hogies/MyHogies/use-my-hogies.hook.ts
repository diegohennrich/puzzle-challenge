import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { useToastGlobal } from "../../../../Components/Toast";
import { IHogie } from "../../../../Services/hoagies/hoagies.interface";
import { HoagiesListUseCase } from "../../../../Usecase/Hoagies/hoagie-list.usecase";

interface IUseMyHogiesProps {
    hoagiesListUseCase: HoagiesListUseCase;
}

export function useMyHogies({ hoagiesListUseCase }: IUseMyHogiesProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [hogies, setHogies] = useState<IHogie[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const navigation = useNavigation();

    const { showSuccess, showError, showWarning } = useToastGlobal();

    const handleLoadHogies = async (page: number = 1, isRefresh: boolean = false) => {
        try {
            if (isRefresh) {
                setIsLoading(true);
            } else if (page > 1) {
                setIsLoadingMore(true);
            } else {
                setIsLoading(true);
            }

            const response = await hoagiesListUseCase.handle(page.toString());
            if (response.isFailure){
                showError(response.error?.message || 'Error loading hogies');
                return;
            }

            const result = response.getValue();
            console.log("result: ", result);
            
            if(result !== null) {
                if (page === 1 || isRefresh) {
                    setHogies(result.data);
                } else {
                    setHogies(prev => [...prev, ...result.data]);
                }
                setCurrentPage(result.page);
                setTotalPages(result.totalPages);
            }
            
        } catch (error) {
            console.log("error: ", error);
        } finally {
            setIsLoading(false);
            setIsLoadingMore(false);
        }
    }

    const handleLoadMore = () => {
        if (!isLoadingMore && currentPage < totalPages) {
            handleLoadHogies(currentPage + 1);
        }
    }

    const handleRefresh = () => {
        setCurrentPage(1);
        handleLoadHogies(1, true);
    }

    // Recarrega os hogies toda vez que a tela ganhar foco
    useFocusEffect(
        useCallback(() => {
            handleRefresh();
        }, [])
    );

    return {
        isLoading,
        isLoadingMore,
        hogies,
        handleLoadMore,
        handleRefresh,
        hasMore: currentPage < totalPages,
    };
}