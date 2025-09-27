"use server"

import { revalidatePath } from "next/cache"

export async function refetchOrders(){
    revalidatePath('/admin/orders');
}