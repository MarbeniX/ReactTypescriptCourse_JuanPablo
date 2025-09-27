"use client"

import { ProductSearchSchema } from "@/src/schemas"
import { redirect } from "next/navigation"
import { toast } from "react-toastify"

export default function ProductSearchForProducts() {
    const handleSearch = (formData: FormData) => {
        const data = {
            search: formData.get('search')
        }
        const response = ProductSearchSchema.safeParse(data)
        if(!response.success){
            response.error.issues.forEach((issue) => {
                toast.error(issue.message)
            })
            return;
        }
        redirect(`/admin/products/search?search=${response.data.search}`)
    }

    return (
        <form
            action={handleSearch}
            className="flex items-center"
        >
            <input
                type="text"
                placeholder="Search products..."
                className="p-2 placeholder-gray-400 w-full bg-white"
                name="search"
            />

            <input
                type="submit"
                value={"Search"}
                className="bg-indigo-600 p-2 uppercase text-white cursor-pointer"
            />
        </form>
    )
}
