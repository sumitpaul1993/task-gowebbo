import mongoose from 'mongoose'
const Schema = mongoose.Schema;

const TaskEntity = mongoose.model('tasks', new Schema({
    task_id: {
        type: String,
        required: true,
        unique: true
    },
    task_type: {
        type: String,
        required: true
    },
    task_details: {
        type: String,
        required: false
    },
    assigned_node_id: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        default: "pending",
        enum: ["pending", "in_progress", "completed", "failed"]
    },
    locked_at: {
        type: Date,
        required: true,
        default: Date.now()
    },
    last_heartbeat: {
        type: Date,
        required: false
    },
    version: {
        type: Number,
        required: true,
        default: 1
    }
}, {
    timestamps: true
}));

export default TaskEntity;