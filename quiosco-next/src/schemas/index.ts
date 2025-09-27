import { z } from 'zod';

export const OrderSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    total: z.number().min(1, 'Empty order, please add products'),
    order: z.array(z.object({
        id: z.number(),
        name: z.string(),
        price: z.number(),
        quantity: z.number(),
        subtotal: z.number()
    }))
})

export const OrderIdSchema = z.object({
    orderId: z.string().transform((val) => parseInt(val)).refine((val) => val > 0, {message: 'Invalid order ID'})
})

export const ProductSearchSchema = z.object({
    search: z.string().min(1, 'Search term is required')
})

export const NewProductSchema = z.object({
    name: z.string()
        .trim()
        .min(1, 'Name is required'),
    price: z.string()
        .trim()
        .min(1, 'Price is required')
        .transform((value) => parseFloat(value))
        .refine((value) => value > 0, {message: 'Price not valid'})
        .or(z.number().min(1, "Category is required")),
    categoryId: z.string()
        .trim()
        .transform((value) => parseInt(value))
        .refine((value) => value > 0, {message: "Category is required"})
        .or(z.number().min(1, "Category is required")),
    image: z.string().min(1, 'Image is required')
})