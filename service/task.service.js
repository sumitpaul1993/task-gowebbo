import { responseInternalErrorHelper, responseSuccessHelper, responseUnauthorizeErrorHelper } from "../helper/response.helper.js";
import { taskAddRepo, taskFindOneAndUpdateRepo, taskFindRepo, taskUpdateRepo } from "../repository/task.repository.js";
import { taskIdempotencyAddRepo } from "../repository/taskIdempotency.repository.js";
import jwt from 'jsonwebtoken';

export const createTask = async (req, res) => {
    const { task_id, task_type, task_details, assigned_node_id } = req.body;

    if (!assigned_node_id) {
        return res.status(400).json({ error: 'assigned_node_id required' });
    }

    try {
        await taskAddRepo({
            task_id,
            task_type,
            task_details,
            assigned_node_id
        })
    } catch (e) {
        console.log(e)
        return res.status(500).json(responseInternalErrorHelper(e))
    }

    return res.status(200).json(responseSuccessHelper('success'));
};

export const fetchTasksForNode = async (req, res) => {
    // console.log(req.nodeId)
    let tasks;
    try {
        tasks = await taskFindRepo(
            {
                assigned_node_id: req.nodeId
            },
            {
                task_id: 1,
                task_type: 1,
                task_details: 1,
                status: 1
            }
        )
    } catch (e) {
        console.log(e)
        return res.status(500).json(responseInternalErrorHelper(e))
    }
    return res.status(200).json(responseSuccessHelper(tasks));
};

export const updateTaskStatus = async (req, res) => {
    const { taskId } = req.params;
    const { status, idempotency_key } = req.body;
    const nodeId = req.nodeId;

    try {
        const task = await taskFindOneAndUpdateRepo(
            {
                task_id: taskId,
                assigned_node_id: nodeId,
                status: { $in: ['pending', 'in_progress'] }
            },
            {
                $set: { status, updated_at: new Date(), last_heartbeat: new Date() },
                $inc: { version: 1 }
            },

        );

        if (!task) {
            return res.status(401).json(responseUnauthorizeErrorHelper("unauthorized or Invalid transition"))
        }

        const idem = await taskIdempotencyAddRepo(
            { task_id: taskId, idempotency_key,status,  }
        );

        return res.status(200).json(responseSuccessHelper("updated"));

    } catch (e) {
        console.log(e)
        return res.status(500).json(responseInternalErrorHelper(e))
    }


};


export const reassignTask = async (req, res) => {
    const { new_node_id } = req.body;
    const { taskId } = req.params;

    try {
        await taskUpdateRepo(
            { task_id: taskId },
            {
                $set: {
                    locked_at: Date.now(),
                    status: 'pending',
                    assigned_node_id: new_node_id
                }
            }
        )
    } catch (e) {
        console.log(e)
        return res.status(500).json(responseInternalErrorHelper(e))
    }
    res.json({ status: 'reassigned' });
};

export const timeoutUpdate = async () => {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    try {
        await taskUpdateRepo(
            {
                status: 'in_progress',
                last_heartbeat: { $lt: fiveMinutesAgo }
            },
            {
                $set: {
                    status: 'failed'
                }
            }
        )
    } catch (e) {
        console.log(e)
    }
}

export const createJWT = async (req, res) => {
    const token = jwt.sign(
        {
            node_id: 'node-123'
        },
        process.env.JWT_SECRET,
        {
            issuer: 'task-system',
            audience: 'worker-nodes',
            expiresIn: '7d'
        }
    );

    return res.status(200).json(responseSuccessHelper(token));
}

