import { body } from 'express-validator';
import { get } from 'node:http';
import z from 'zod';

const createProjectSchema = z.object({
    body: z.object({
        name: z.string().min(3, 'Project name is required'),
        description: z.string().min(10, 'Project description is required'),
    }),
});


const deleteProjectSchema = z.object({
    params: z.object({
        projectId: z.string().min(1, 'Project ID is required'),
    }),
});



export {
    createProjectSchema,
    deleteProjectSchema
}