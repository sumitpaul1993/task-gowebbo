import { responseValidationErrorHelper } from "../helper/response.helper.js";
import { createJWT, createTask, fetchTasksForNode, reassignTask, updateTaskStatus } from "../service/task.service.js";
import { CreateTaskValidator, UpdateTaskValidator } from "../validator/task.validator.js";

export const createTaskController = async function (req, res) {
    // const { error } = CreateTaskValidator(req.body);
    // if (error) {
    //     return res.status(422).json(responseValidationErrorHelper(error.message))
    // }

    return createTask(req, res);
}

export const getTaskController = async function (req, res) {
    return fetchTasksForNode(req, res);
}

export const updateTaskController = async function (req, res) {
    return updateTaskStatus(req, res);
}

export const reassignTaskController = async function (req, res) {
    return reassignTask(req, res);
}

export const createJWTController = async function (req, res) {
    return createJWT(req, res);
}




