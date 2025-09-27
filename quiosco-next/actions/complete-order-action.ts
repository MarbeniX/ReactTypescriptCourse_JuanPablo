"use server"

import { OrderIdSchema } from "@/src/schemas"
import { prisma } from "@/src/lib/prisma"
import { revalidatePath } from "next/cache"

export async function completeOrderAction(formData : FormData){
    const data = {
        orderId : formData.get('order_id')!
    }
    const response =  OrderIdSchema.safeParse(data)
    try{
        if(response.success){
            await prisma.order.update({
                where: {
                    id: response.data.orderId
                },
                data: {
                    status: true, 
                    orderReadyAt: new Date(Date.now())
                }
            })
        }
        revalidatePath('/admin/orders')
    }catch(error){
        console.log(error)
    }
} 