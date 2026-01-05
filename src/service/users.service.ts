import { usersRepository } from "../db/users.repository";

export const usersService = {
    async getMyProfile(id: number) {
        const user = await usersRepository.findUserById(id);

        if (!user) {
            throw new Error("User not found");
        }

        return {
            id: user.id,
            email: user.email,
            login: user.login,
        };
    },
};
