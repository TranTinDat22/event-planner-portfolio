import mongoose from "mongoose";
import { userModel } from "@/models/users.model";

declare global {
    namespace Express {
        interface Request {
            userId: mongoose.Types.ObjectId;
            sessionId: mongoose.Types.ObjectId;
            user?: userModel;
        }
    }
}
export {};
