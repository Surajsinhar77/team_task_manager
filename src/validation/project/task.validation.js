import z from 'zod';
import { PRIORITY, PRIORITY_LIST, STATUS, STATUS_LIST } from '../../config/constant.js';

export const addTaskSchema = z.object({
    body: z.object({
        projectId: z.string().length(24, 'Invalid project ID'),
        title: z.string().min(1, 'Title is required'),
        assignedTo: z.string().length(24, 'Invalid user ID'),
        description: z.string().min(10, 'Description is required'),
        status: z.enum(STATUS_LIST, 'Invalid status').default(STATUS.TODO),
        dueDate: z.coerce.date({
            required_error: 'Due date is required'
        }),
        priority: z.enum(PRIORITY_LIST, 'Invalid priority').default(PRIORITY_LIST[PRIORITY.MEDIUM])
    })
});



export const deleteTaskSchema = z.object({
    params: z.object({
        taskId: z.string().length(24, 'Task ID is required')
    }),
    body: z.object({
        projectId: z.string().length(24, 'Project ID is required')
    })
});

export const getProjectTasksSchema = z.object({
    params: z.object({
        projectId: z.string().length(24, 'Project ID is required')
    })
});


export const updateTaskStatusSchema = z.object({
    params: z.object({
        taskId: z.string().length(24, 'Task ID is required')
    }),
    body: z.object({
        status: z.enum(STATUS_LIST, 'Invalid status'),
        projectId: z.string().length(24, 'Project ID is required')
    })
});

