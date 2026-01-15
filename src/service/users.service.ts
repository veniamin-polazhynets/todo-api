import {
    BadRequestError,
    NotFoundError,
} from "../application/errors/http.errors";
import { compareHash } from "../application/hash";
import { usersRepository } from "../db/users.repository";
import { UpdateUserDto, UserResponse } from "../types/user";

export const usersService = {
    async getMyProfile(userId: number): Promise<UserResponse> {
        const user = await usersRepository.findUserById(userId);

        if (!user) {
            throw new NotFoundError("User not found");
        }

        if (!user.login) {
            throw new BadRequestError("User login is not set");
        }

        return {
            id: user.id,
            email: user.email,
            login: user.login,
        };
    },

    async updateMyProfile(
        userId: number,
        dto: UpdateUserDto,
    ): Promise<UserResponse> {
        const newLogin = dto.newLogin.trim();

        const user = await usersRepository.findUserById(userId);

        if (!user) {
            throw new NotFoundError("User not found");
        }

        if (newLogin === user.login) {
            throw new BadRequestError("You are already using this login");
        }

        if (newLogin) {
            const existingLogin =
                await usersRepository.findUserByLogin(newLogin);
            if (existingLogin) {
                throw new BadRequestError(
                    "User with this login already exists",
                );
            }
        }

        const isHashesEqual = await compareHash(
            dto.password,
            user.passwordHash,
        );

        if (isHashesEqual === false) {
            throw new BadRequestError("Invalid password");
        }

        await usersRepository.updateLogin(userId, newLogin);

        return {
            id: user.id,
            email: user.email,
            login: newLogin,
        };
    },

    async deleteMyAccount(userId: number, password: string): Promise<number> {
        const user = await usersRepository.findUserById(userId);

        if (!user) {
            throw new NotFoundError("User not found");
        }

        const isHashesEqual = await compareHash(password, user.passwordHash);

        if (isHashesEqual === false) {
            throw new BadRequestError("Invalid password");
        }

        await usersRepository.deleteUser(userId);

        return userId;
    },
};
