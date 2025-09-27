"use server"

import { prisma } from "@/src/lib/prisma"
import { NewProductSchema } from "@/src/schemas"
import { revalidatePath } from "next/cache"

export async function updateProduct(data: unknown, id: string){
    const result = NewProductSchema.safeParse(data)
    if(!result.success){
        return {
            errors:  result.error.issues
        }
    }
    await prisma.product.update({
        where: {
            id: +id
        },
        data: result.data
    })
    revalidatePath('/admin/products')
}