import mongoose from 'mongoose'
const Schema = mongoose.Schema;

const TaskIdempotencyEntity = mongoose.model('task_idempotency', new Schema({
    task_id: {
        type: String,
        required: true
    },
    idempotency_key: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        default: "pending",
        enum: ["pending", "in_progress", "completed", "failed"]
    }
}, {
    timestamps: true
}));

export default TaskIdempotencyEntity;