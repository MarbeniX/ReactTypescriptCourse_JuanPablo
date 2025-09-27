"use server"

import { prisma } from "@/src/lib/prisma"
import { OrderSchema } from "@/src/schemas"

export async function createOrderAction(data : unknown) {
    const response = OrderSchema.safeParse(data)
    if(!response.success){
        return{
            errors: response.error.issues
        }
    }

    try{
        await prisma.order.create({
            data: {
                name: response.data.name, 
                total: response.data.total, 
                orderProducts: {
                    create: response.data.order.map((item) => ({
                        productId: item.id, 
                        quantity: item.quantity
                    }))
                }
            }
        })
    }catch(error){
        console.log(error)
    }
}