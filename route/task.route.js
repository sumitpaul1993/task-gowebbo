import express from 'express'
import { createJWTController, createTaskController, getTaskController, reassignTaskController, updateTaskController } from '../controller/task.controller.js';
import { AuthNodeMiddleware } from '../middleware/auth.middleware.js';
import { payloadValidationMiddleware } from '../middleware/validate.middleware.js';
import { CreateTaskValidator, ReassignTaskValidator, UpdateTaskValidator } from '../validator/task.validator.js';

// define router handel
const TaskRouter = express.Router()


//define routes
TaskRouter.post(
    '/create-jwt-test',
    createJWTController
);

TaskRouter.post(
    '/',
    payloadValidationMiddleware(CreateTaskValidator, 'body'),
    createTaskController
);

TaskRouter.get(
    '/',
    AuthNodeMiddleware,
    getTaskController
);

TaskRouter.patch(
    '/:taskId',
    payloadValidationMiddleware(UpdateTaskValidator, 'body'),
    AuthNodeMiddleware,
    updateTaskController
);

TaskRouter.post(
    '/:taskId/reassign',
    payloadValidationMiddleware(ReassignTaskValidator, 'body'),
    reassignTaskController
);

export default TaskRouter;