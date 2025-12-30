export interface User {
    id: number;
    email: string;
    passwordHash: string;
    login: string;
}

export interface CreateUserDto {
    email: string;
    password: string;
    login: string | null;
}

export interface UpdateUserDto {
    email: string;
    password: string;
    login: string;
}

export interface LoginDto {
    emailOrLogin: string;
    password: string;
}

export interface UserResponse {
    id: number;
    email: string;
    login: string;
}
