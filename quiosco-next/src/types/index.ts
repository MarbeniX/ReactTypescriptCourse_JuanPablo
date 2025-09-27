import { Category, Order, OrderProducts, Product } from "@/app/generated/prisma";

export type OrderItem = Pick<Product, 'id' | 'name' | 'price'> & {
    quantity: number
    subtotal: number
}

export type Link = {
    url: string
    text: string
    blank: boolean
}

export type OrderWithProducts = Order & {
    orderProducts: (OrderProducts & {
        product: Product
    })[]
}

export type ProductWithCategory = Product & {
    category: Category
}