import { body } from 'express-validator';
import z from 'zod';

const loginSchema = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string().min(6)
    })
});


const registerSchema = z.object({
    body: z.object({
        name: z.string().min(2),
        email: z.string().email(),
        password: z.string().min(6)
    })
});

const updateProfileSchema = z.object({  
    body: z.object({
        name: z.string().min(2),
        email: z.string().email(),
        password: z.string().min(6)
    })
});

export {
    loginSchema,
    registerSchema
}



