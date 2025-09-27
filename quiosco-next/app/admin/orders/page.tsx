"use client"

import { refetchOrders } from "@/actions/refetch-orders-action";
import OrderCard from "@/components/order/OrderCard";
import Titulo from "@/components/ui/Titulo";
import { OrderWithProducts } from "@/src/types";
import useSWR from "swr";

export default function OrdersPage() {
    const url = '/admin/orders/api'
    const fetcher = () => fetch(url).then(res => res.json()).then(data => data);
    const { data, error, isLoading } = useSWR<OrderWithProducts[]>(url, fetcher, {
        refreshInterval: 60000, 
        revalidateOnFocus: false,
    })
    
    if(isLoading) return <p>Loading...</p>
    if(error) return <p>Error loading orders</p>
    if(data)return (
        <>
            <Titulo>Orders page</Titulo>

            <form
                action={refetchOrders}
            >
                <input
                    type="submit"
                    value="Get Orders"
                    className="bg-amber-400 w-full lg:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer hover:bg-amber-500 transition-colors rounded-lg shadow-md"
                />
            </form>

            {data.length !== 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
                    {data.map(order => (
                        <OrderCard
                            key={order.id}
                            order={order}
                        />
                    ))}
                </div>
            ) : (
                <p>No orders yet</p>
            )}
        </>
    )
}
