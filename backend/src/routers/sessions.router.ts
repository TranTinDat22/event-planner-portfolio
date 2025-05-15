import { Router } from 'express';
import { getSessionsHandler } from '@/controllers/sessions.controller';

const sessionsRouter = Router();

// GET /sessions - Retrieve all sessions
sessionsRouter.get('/', getSessionsHandler);

export default sessionsRouter;
