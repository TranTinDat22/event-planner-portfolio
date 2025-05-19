import mongoose, { Document, Schema } from "mongoose";
import bcrypt from "bcryptjs";
import { compareValues } from "@/utils/bcrypt";
import { UserRole, UserStatus } from "@/enums/user.enums";

/**
 * Interface representing a User document in MongoDB.
 */
export interface IUser extends Document {
    username: string;
    name: string;
    email: string;
    password: string;
    dateOfBirth: Date;
    role: string;
    status: string;
    avatar?: string;
    createdAt?: Date;
    updatedAt?: Date;
    __v?: number;

    comparePassword(candidatePassword: string): Promise<boolean>;
    omitPassword(): Omit<this, "password">;
}

/**
 * Mongoose schema for User.
 */
const UserSchema: Schema<IUser> = new Schema(
    {
        username: { type: String, required: true, unique: true },
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        dateOfBirth: { type: Date, required: true },
        avatar: {
            type: String,
        },
        role: {
            type: String,
            enum: Object.values(UserRole),
            default: UserRole.USER,
        },
        status: {
            type: String,
            enum: Object.values(UserStatus),
            default: UserStatus.ACTIVE,
        },
    },
    { timestamps: true }
);

/**
 * Hash the user's password before saving if it has been modified.
 */
UserSchema.pre<IUser>("save", async function (next) {
    if (!this.isModified("password")) return next();
    const saltRounds = 10;
    this.password = await bcrypt.hash(this.password, saltRounds);
    next();
});

/**
 * Compare a candidate password with the user's hashed password.
 * @param candidatePassword - The password to compare.
 * @returns Promise<boolean>
 */
UserSchema.methods.comparePassword = function (
    this: IUser,
    candidatePassword: string
): Promise<boolean> {
    return compareValues(candidatePassword, this.password);
};

/**
 * Return the user object without the password field.
 * @returns User object without password.
 */
UserSchema.methods.omitPassword = function (this: IUser) {
    const user = this.toObject();
    delete user.password;
    return user;
};

/**
 * User model.
 */
const UserModel = mongoose.model<IUser>("User", UserSchema);

export default UserModel;
