export interface User {
    id: number;
    email: string;
    passwordHash: string;
    login: string | null;
}

export interface CreateUserDao {
    email: string;
    passwordHash: string;
    login: string | null;
}

export interface UserResponse {
    id: number;
    email: string;
    login: string;
}
