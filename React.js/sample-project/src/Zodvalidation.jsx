import { z } from 'zod';
export const userdataSchema = z.object({
    name: z.string(),
    age: z.number().min(18, 'Age should be more than 18'),
    address: z.string().min(10, 'Please enter a valid address')
})