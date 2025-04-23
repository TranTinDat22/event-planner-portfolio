import { Router } from "express";
import { getSessionsHandler } from "../controllers/session.controller";

const sessionRouter = Router();

// prefix '/session'
sessionRouter.get("/", getSessionsHandler);

export default sessionRouter;
