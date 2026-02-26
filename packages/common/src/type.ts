import {z} from 'zod';

export const CreateUserSchema =z.object({
    username  : z.string().min(2).max(100),
    password : z.string().min(6).max(100),
    Name : z.string().min(2).max(100)
})
export const SigninSchema =z.object({
    username  : z.string().min(2).max(100),
    password : z.string().min(6).max(100)
})
export const roomSchema = z.object({
    name : z.string().min(2).max(100)
})