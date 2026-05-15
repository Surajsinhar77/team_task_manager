import { Schema , model } from 'mongoose';
import { PRIORITY , PRIORITY_LIST, STATUS_LIST, STATUS} from '../../config/constant.js';

const taskSchema = new Schema({
    title: {
        type: String,
        required: true,
    },

    project: {
        type: Schema.Types.ObjectId,
        ref: 'Project',
        required: true,
    },

    description :{
        type: String,
        required: true,
    },

    dueDate:{
        type: Date,
        required: true,
    },

    priority: {
        type: String,
        enum: PRIORITY_LIST,
        default: PRIORITY.MEDIUM,
        required: true,
    },

    assignedBy:{
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },

    assignedTo: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },

    status: {
        type: String,
        enum: STATUS_LIST,
        default: 'todo',
    },
}, { timestamps: true });

const Task =  model('Task', taskSchema);

export default Task;