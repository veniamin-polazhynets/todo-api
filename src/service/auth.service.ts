import { hashPassword } from "../application/hash";
import { usersRepository } from "../db/users.repository";
import { CreateUserDto, User, UserResponse } from "../types/user";

export const authService = {
    async registration(dto: CreateUserDto): Promise<UserResponse> {
        const hashedPassword = await hashPassword(dto.password);

        const existingUser = await usersRepository.findUserByEmail(dto.email)

        if (existingUser) {
            throw new Error('User with this email already exists')
        }

        const login = dto.login && dto.login.trim() !== "" ? dto.login : null;

        const user = await usersRepository.createUser({
            email: dto.email,
            login,
            password: hashedPassword,
        });

        if (!user.login) {
            const defaultLogin = `User_${user.id}`;
            await usersRepository.updateLogin(user.id, defaultLogin);
            user.login = defaultLogin;
        }

        return {
            id: user.id,
            email: user.email,
            login: user.login!,
        };
    },
};
