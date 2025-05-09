import bcrypt from "bcryptjs";

export const compareValues = async (value: string, hashedValue: string) => {
    try {
        return await bcrypt.compare(value, hashedValue);
    } catch {
        return false;
    }
};
