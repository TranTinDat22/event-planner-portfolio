import { compareValues } from "@/utils/bcrypt";
import mongoose, { Document, Schema } from "mongoose";
import bcrypt from "bcryptjs";
import { UserRole, UserStatus } from "@/enums/user.enums";

// 1. Interface for User TypeScript object
export interface userModel extends Document {
    username: string;
    name: string;
    email: string;
    password: string;
    dateOfBirth: Date;
    role: string;
    status: string;
    verified: boolean;
    avatar?: string;
    createdAt?: Date;
    updatedAt?: Date;
    __v?: number; // Version for controlling OCC (Optimistic Concurrency Control)

    // Compare password method
    comparePassword(candidatePassword: string): Promise<boolean>;
    omitPassword(): Pick<
        // Hide passwords method
        userModel,
        | "_id"
        | "username"
        | "name"
        | "email"
        | "dateOfBirth"
        | "verified"
        | "avatar"
        | "createdAt"
        | "updatedAt"
        | "__v"
    >;
}

// 2. Mongoose Schema
const UserSchema: Schema = new Schema<userModel>(
    {
        username: { type: String, required: true, unique: true },
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        dateOfBirth: { type: Date, required: true },
        verified: { type: Boolean, default: false, required: true },
        avatar: { type: String, default: null },
        role: { type: String, default: UserRole.USER },
        status: { type: String, default: UserStatus.ACTIVE },
    },
    { timestamps: true }
);

// Hashed the password before saving it to the database
UserSchema.pre("save", async function (this: userModel, next) {
    if (!this.isModified("password")) return next();

    const saltRounds = 10;
    this.password = await bcrypt.hash(this.password, saltRounds);
    next();
});

// Instance method to compare password
UserSchema.methods.comparePassword = function (
    this: userModel,
    candidatePassword: string
) {
    return compareValues(candidatePassword, this.password);
};

UserSchema.methods.omitPassword = function () {
    const user = this.toObject(); // Turned into a plain JS obj
    delete user.password; // Delete the user password from the response
    return user; // return user
};

// 3. Model export
const UserModel = mongoose.model<userModel>("User", UserSchema);
export default UserModel;
