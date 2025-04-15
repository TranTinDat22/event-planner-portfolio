import { compareValues } from '../utils/bcrypt';
import { NOT_FOUND } from '../constants/http';
import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcrypt';

// 1. Interface for User TypeScript object
export interface IUser extends Document {
  username: string;
  name: string;
  email: string;
  password: string;
  dateOfBirth: Date;
  avatar?: string;
  createdAt?: Date;
  updatedAt?: Date;
  __v?: number; // Version for controlling OCC (Optimistic Concurrency Control)

  comparePassword(candidatePassword: string): Promise<boolean>;
  omitPassword(): Pick<
    IUser,
    | '_id'
    | 'username'
    | 'name'
    | 'email'
    | 'dateOfBirth'
    | 'avatar'
    | 'createdAt'
    | 'updatedAt'
    | '__v'
  >;
}

// 2. Mongoose Schema
const UserSchema: Schema = new Schema<IUser>(
  {
    username: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    avatar: { type: String },
  },
  { timestamps: true }
);

// Hashed the password before saving it to the database
UserSchema.pre('save', async function (this: IUser, next) {
  if (!this.isModified('password')) return next();

  const saltRounds = 10;
  this.password = await bcrypt.hash(this.password, saltRounds);
  next();
});

// Instance method to compare password
UserSchema.methods.comparePassword = function (
  this: IUser,
  candidatePassword: string
) {
  return compareValues(candidatePassword, this.password);
};

UserSchema.methods.omitPassword = function () {
  const user = this.toObject(); // Turned into a plain JS obj
  delete user.password; // Delete the user password from the response
  return user; // return user
}

// 3. Model export
const User = mongoose.model<IUser>('User', UserSchema);
export default User;
