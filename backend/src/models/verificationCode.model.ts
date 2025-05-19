import mongoose, { Schema, Document, Model } from "mongoose";
import VerificationCodeType from "@/constants/verificationCodeTypes";

/**
 * Interface representing a VerificationCode document in MongoDB.
 */
export interface VerificationCodeDocument extends Document {
    userId: mongoose.Types.ObjectId;
    type: VerificationCodeType;
    expiresAt: Date;
    createdAt: Date;
}

/**
 * Mongoose schema for the VerificationCode collection.
 */
const verificationCodeSchema = new mongoose.Schema<VerificationCodeDocument>({
    userId: {
        ref: "User",
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        index: true,
    },
    type: { type: String, required: true },
    createdAt: { type: Date, required: true, default: Date.now },
    expiresAt: { type: Date, required: true },
});

/**
 * Mongoose model for VerificationCode.
 */
const VerificationCodeModel = mongoose.model<VerificationCodeDocument>(
    "VerificationCode",
    verificationCodeSchema,
    "verification_codes"
);
export default VerificationCodeModel;
