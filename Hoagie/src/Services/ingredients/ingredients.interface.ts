export interface IListIngredientsResponse {
    total: number;
    page: number
    totalPages: number;
    data: IIngredient[];
}

export interface IIngredient {
    _id: string;
    name: string;
    __v: number;
    createdAt: string;
    updatedAt: string;
}
           