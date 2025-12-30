import bcrypt from "bcryptjs";

export const hashPassword = async (password: string): Promise<string> => {
    const hash = await bcrypt.hash(password, 10);
    return hash;
};

export const compareHash = async (
    password: string,
    hash: string,
): Promise<boolean> => {
    return await bcrypt.compare(password, hash);
};
