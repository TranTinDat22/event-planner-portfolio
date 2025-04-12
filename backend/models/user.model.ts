import mongoose, { Document, Schema } from 'mongoose';

// 1. Interface for User TypeScript object
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  dateOfBirth: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

// 2. Mongoose Schema
const UserSchema: Schema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
  },
  { timestamps: true }
);

// 3. Model export
const User = mongoose.model<IUser>('User', UserSchema);
export default User;
