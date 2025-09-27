"use server"

import { prisma } from "@/src/lib/prisma";
import { NewProductSchema } from "@/src/schemas";

export async function createNewProduct(data: unknown){
    const result = NewProductSchema.safeParse(data)
    if(!result.success){
        return {
            errors: result.error.issues
        }
    }
    await prisma.product.create({
        data: result.data
    })
}