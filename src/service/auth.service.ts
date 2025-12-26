import { compareHash, hashPassword } from "../application/hash";
import { jsonwebtoken } from "../application/jwt";
import { usersRepository } from "../db/users.repository";
import { CreateUserDto, LoginDto, User, UserResponse } from "../types/user";

export const authService = {
    async registration(dto: CreateUserDto): Promise<UserResponse> {
        const hashedPassword = await hashPassword(dto.password);

        const existingEmail = await usersRepository.findUserByEmail(dto.email);

        if (existingEmail) {
            throw new Error("User with this email already exists");
        }

        const existingLogin = await usersRepository.findUserByLogin(dto.login!);

        if (existingLogin) {
            throw new Error("User with this login already exists");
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

    async login(dto: LoginDto): Promise<string> {
        const user = await usersRepository.findUserByEmailOrLogin(
            dto.emailOrLogin,
        );

        if (!user) {
            throw new Error("User does not exist");
        }

        const isHashesEqual = await compareHash(dto.password, user.password);

        if (isHashesEqual === false) {
            throw new Error("Invalid password");
        }

        const token = jsonwebtoken.createToken(String(user.id));

        return token;
    },
};
