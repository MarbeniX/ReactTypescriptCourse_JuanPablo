"use client"

import { Product } from "@/app/generated/prisma"
import { useStore } from "@/src/store"

type AddProductButtonProps = {
    product: Product
}

export default function AddProductButton({ product }: AddProductButtonProps) {
    const addToOrder = useStore((state) => state.addToOrder)

    return (
        <button 
            type="button"
            className="bg-indigo-500 hover:bg-indigo-600 cursor-pointer text-white w-full p-3 mt-5 text-2xl rounded-md uppercase font-bold"
            onClick={() => addToOrder(product)}
        >Add</button>
    )
}
