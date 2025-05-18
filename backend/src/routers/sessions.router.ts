import { Router } from 'express';
import { deleteSessionHandler, getSessionsHandler } from '@/controllers/sessions.controller';

const sessionsRouter = Router();

// GET /sessions - Retrieve all sessions
sessionsRouter.get('/', getSessionsHandler);

// DELETE /sessions/:id - Delete a specific session
sessionsRouter.delete('/delete-session', deleteSessionHandler);

export default sessionsRouter;
