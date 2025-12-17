export interface ICreateCommentPayload {
    text: string;
    hoagie: string;
}

export interface IComment {
    _id: string;
    text: string;
    user: {
        _id: string;
        name: string;
        email: string;
    };
    hoagie: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
}