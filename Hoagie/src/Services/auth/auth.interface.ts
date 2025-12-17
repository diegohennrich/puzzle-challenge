export interface ISignUpPayload {
    email: string
    password: string
    name: string
}

export interface ISignUpResponse {
    name: string
    email: string
    _id: string
}

export interface ISignInPayload {
    email: string
    password: string
}

export interface ISignInResponse {
    token: string
    user: {
        _id: string
        name: string
        email: string
    }
}