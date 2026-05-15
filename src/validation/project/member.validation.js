import { body } from 'express-validator';
import z from 'zod';

export const addMemberSchema = z.object({
    body: z.object({
        memberId: z.string().length(24, 'Invalid user ID'),
        projectId: z.string().length(24, 'Invalid project ID'),
    })
});


export const removeMemberSchema = z.object({
    body: z.object({
        memberId: z.string().length(24, 'Invalid user ID'),
        projectId: z.string().length(24, 'Invalid project ID')
    })
});


export const getMembersSchema = z.object({
    params: z.object({
        projectId: z.string().length(24, 'Invalid project ID')
    })
});

