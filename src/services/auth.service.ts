import {
    BadRequestError,
    UnauthorizedError,
} from "../application/errors/http.errors";
import { compareHash, hashPassword } from "../application/hash";
import { jsonwebtoken } from "../application/jwt";
import { usersRepository } from "../repositories/users.repository";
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
            login: dto.login ?? null,
        });

        if (user.login === null) {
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
        const isEmail = dto.emailOrLogin.includes("@");

        const user = isEmail
            ? await usersRepository.findUserByEmail(dto.emailOrLogin)
            : await usersRepository.findUserByLogin(dto.emailOrLogin);

        if (!user) {
            throw new UnauthorizedError("Invalid credentials");
        }

        const isPasswordValid = await compareHash(
            dto.password,
            user.passwordHash,
        );

        if (!isPasswordValid) {
            throw new UnauthorizedError("Invalid credentials");
        }

        const token = jsonwebtoken.createToken(user.id);

        return token;
    },
};
