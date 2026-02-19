import {
    BadRequestError,
    NotFoundError,
} from "../application/errors/http.errors";
import { compareHash } from "../application/hash";
import { usersRepository } from "../repositories/users.repository";
import { DeleteUserDto } from "../schemas/users/delete-user.schema";
import { UpdateUserDto } from "../schemas/users/update-user.schema";
import { UserResponse } from "../types/user";

export const usersService = {
    async getMyProfile(userId: number): Promise<UserResponse> {
        const user = await usersRepository.findUserById(userId);

        return {
            id: user.id,
            email: user.email,
            login: user.login!,
        };
    },

    async updateMyProfile(
        userId: number,
        dto: UpdateUserDto,
    ): Promise<UserResponse> {
        const user = await usersRepository.findUserById(userId);

        if (dto.newLogin === user.login) {
            throw new BadRequestError("You are already using this login");
        }

        if (dto.newLogin) {
            const existingLogin = await usersRepository.findUserByLogin(
                dto.newLogin,
            );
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

        await usersRepository.updateLogin(userId, dto.newLogin);

        return {
            id: user.id,
            email: user.email,
            login: dto.newLogin,
        };
    },

    async deleteMyAccount(userId: number, dto: DeleteUserDto): Promise<number> {
        const user = await usersRepository.findUserById(userId);

        const isHashesEqual = await compareHash(
            dto.password,
            user.passwordHash,
        );

        if (isHashesEqual === false) {
            throw new BadRequestError("Invalid password");
        }

        await usersRepository.deleteUser(userId);

        return userId;
    },
};
