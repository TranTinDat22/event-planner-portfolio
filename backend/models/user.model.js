import mongoose, { Schema } from 'mongoose';
// 2. Mongoose Schema
const UserSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
}, { timestamps: true });
// 3. Model export
const User = mongoose.model('User', UserSchema);
export default User;
//# sourceMappingURL=user.model.js.map