import { create } from "zustand";
import { OrderItem } from "./types";
import { Product } from "@/app/generated/prisma";

export interface Store {
    order: OrderItem[],
    addToOrder: (product : Product) => void,
    decreaseQuantity: (productId: Product['id']) => void,
    increaseQuantity: (productId: Product['id']) => void,
    deleteItemFromOrder: (productId: Product['id']) => void,
    clearOrder: () => void
}

export const useStore = create<Store>((set, get) => ({
    order: [],
    addToOrder: (product) => {
        const { categoryId, image, ...data} = product //destructuring to remove categoryId and image from the product objetct
        let order : OrderItem[] = []
        if(get().order.find((item) => item.id === product.id)){
            order = get().order.map((item) => {
                if(item.id === product.id){
                    return{
                        ...item, 
                        quantity: item.quantity + 1,
                        subtotal: (item.quantity + 1) * product.price
                    }
                }else{
                    return item;
                }
            })
        }else{
            order = [...get().order, {
                ...data, //Just take the new object data to match the OrderItem type
                quantity: 1,
                subtotal: 1 * product.price
            }]
        }

        set(() => ({
            order: order
        }))
    },
    decreaseQuantity: (productId) => {
        const order = get().order.map((item) => item.id === productId ? {
            ...item, 
            quantity: item.quantity - 1,
            subtotal: (item.quantity - 1) * item.price
        } : {
            ...item
        }).filter((item) => {
            if(item.quantity === 0){
                return null
            }
            return item
        }) 
        set(() => ({
            order: order
        }))
    },
    increaseQuantity: (productId) => {
        const order = get().order.map((item) => item.id === productId ? {
            ...item, 
            quantity: item.quantity + 1,
            subtotal: (item.quantity + 1) * item.price
        } : {
            ...item
        })
        set(() => ({
            order: order
        }))
    },
    deleteItemFromOrder: (productId) => {
        const order = get().order.filter((item) => item.id !== productId)
        set(() => ({
            order: order
        }))
    },
    clearOrder: () => {
        set(() => ({
            order: []
        }))
    }
})) 