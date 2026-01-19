import {
    BadRequestError,
    NotFoundError,
} from "../application/errors/http.errors";
import { compareHash, hashPassword } from "../application/hash";
import { jsonwebtoken } from "../application/jwt";
import { usersRepository } from "../db/users.repository";
import { LoginDto } from "../schemas/users/login.schema";
import { RegistrationDto } from "../schemas/users/registration.schema";
import { UserResponse } from "../types/user";

export const authService = {
    async registration(dto: RegistrationDto): Promise<UserResponse> {
        const hashedPassword = await hashPassword(dto.password);

        const existingEmail = await usersRepository.findUserByEmail(dto.email);

        if (existingEmail) {
            throw new BadRequestError("User with this email already exists");
        }

        if (dto.login) {
            const existingLogin = await usersRepository.findUserByLogin(
                dto.login,
            );
            if (existingLogin) {
                throw new BadRequestError(
                    "User with this login already exists",
                );
            }
        }

        const user = await usersRepository.createUser({
            email: dto.email,
            passwordHash: hashedPassword,
            login: dto.login,
        });

        if (!user.login) {
            const defaultLogin = `User_${user.id}`;
            await usersRepository.updateLogin(user.id, defaultLogin);
            user.login = defaultLogin;
        }

        return {
            id: user.id,
            email: user.email,
            login: user.login,
        };
    },

    async login(dto: LoginDto): Promise<string> {
        const user = await usersRepository.findUserByEmailOrLogin(
            dto.emailOrLogin,
        );

        if (!user) {
            throw new NotFoundError("User does not exist");
        }

        const isHashesEqual = await compareHash(
            dto.password,
            user.passwordHash,
        );

        if (isHashesEqual === false) {
            throw new BadRequestError("Invalid password");
        }

        const token = jsonwebtoken.createToken(user.id);

        return token;
    },
};
