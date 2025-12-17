import { IComment } from "../comments/comments.interface";

export interface IHogie  {
    _id:        string;
    name: string;
    creator: {
        _id: string;
        name: string;
        email: string;
    };
    picture: string;
    ingredients: {
        _id: string;
        name: string;
    }[];
    comments: IComment[];
    createdAt: string;
    updatedAt: string;
    __v: number;
}

export interface IListHogiesResponse {
    total: number;
    page: number;
    totalPages: number;
    data: IHogie[];
}