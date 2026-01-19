import Joi from 'joi'

// export const CreateTaskValidator = function (data) {
//     const schema = Joi.object({
//         task_id: Joi.string().required(),
//         task_type: Joi.string().required(),
//         task_details: Joi.string().required(),
//         assigned_node_id: Joi.string().required()
//     }).required()
//     return schema.validate(data)
// }

export const CreateTaskValidator = Joi.object({
    task_id: Joi.string().required(),
    task_type: Joi.string().required(),
    task_details: Joi.string().required(),
    assigned_node_id: Joi.string().required()
}).required()


export const UpdateTaskValidator = Joi.object({
    status: Joi.string().required(),
    idempotency_key: Joi.string().required(),
}).required()

export const ReassignTaskValidator = Joi.object({
    new_node_id: Joi.string().required()
}).required()
