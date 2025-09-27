"use client"

import { useStore } from "@/src/store"
import AddProductDetails from "../products/AddProductDetails"
import { useMemo } from "react"
import { formatCurrency } from "@/src/utils"
import { createOrderAction } from "@/actions/create-order-action"
import { OrderSchema } from "@/src/schemas"
import { toast } from "react-toastify"

export default function OrderSummary() {
    const order = useStore((state) => state.order)
    const clearOrder = useStore((state) => state.clearOrder)
    const total = useMemo(() => order.reduce((total, item) => total + (item.quantity * item.price), 0), [order])

    const handleCheckout = async (formData: FormData) => {
        const data = {
            name: formData.get('name'),
            total,
            order
        }
        //Client validation
        const result = OrderSchema.safeParse(data)
        if(!result.success){
            result.error.issues.forEach((issue) => {
                toast.error(issue.message)
            })
            return
        }
        //Server validation
        const response = await createOrderAction(data)
        if(response?.errors){
            response.errors.forEach((error) => {
                toast.error(error.message)
            })
        }
        toast.success('Order created successfully')
        clearOrder()
    }

    return (
        <aside className="lg:h-screen lg:overflow-y-scroll md:w-64 lg:w-96 p-5">
            <h1 className="text-4xl text-center font-black mb-5">My order</h1>

            {order.length === 0 ? (
                <p className="font-bold text-black text-center mt-10">No items yet</p>
            ) : (
                <>
                    {order.map((item) => (
                        <AddProductDetails
                            key={item.id}
                            item={item}
                        />
                    ))}

                    <p className="text-4xl mt-10 text-center">Total <span className="font-bold">{(formatCurrency(total))}</span></p>

                    <form
                        className="w-full mt-10 space-y-5"
                        action={handleCheckout}
                    >
                        <input 
                            type="text"
                            name="name"
                            placeholder="Name"
                            className="w-full p-2 rounded border-gray-500 bg-white "
                        />

                        <input
                            className="w-full py-2 rounded text-white uppercase font-bold bg-black cursor-pointer hover:bg-gray-800 transition-colors"
                            type="submit"
                            value="Checkout"
                        />
                    </form>
                </>
            )}
        </aside>
    )
}
