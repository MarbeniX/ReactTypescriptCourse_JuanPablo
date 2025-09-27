"use client"

import { createNewProduct } from "@/actions/create-new-product"
import { updateProduct } from "@/actions/edit-product-action"
import { NewProductSchema } from "@/src/schemas"
import { useParams } from "next/navigation"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

export default function EditProductForm({children}: {children: React.ReactNode}) {
    const params = useParams()
    const productId = params.id as string

    const router = useRouter()

    const handleSubmit = async(formData: FormData) => {
        const data = {
            name: formData.get('name'),
            price: formData.get('price'),
            categoryId: formData.get('categoryId'),
            image: formData.get('image')
        }
        //Client validation
        const result = NewProductSchema.safeParse(data)
        if(!result.success){
            result.error.issues.forEach(issue => {
                toast.error(issue.message)
            })
            return
        }
        //Server validation and creation
        const response = await updateProduct(result.data, productId)
        if(response?.errors){
            response.errors.forEach(issue => {
                toast.error(issue.message)
            })
            return 
        }
        toast.success('Product updated successfully')
        router.push('/admin/products')
    }

    return (
        <div className="bg-white mt-10 px-5 py-10 rounded-md shadow-md max-w-3xl mx-auto">
            <form 
                className="space-y-5"
                action={handleSubmit}
            >
                {children}
                <input
                    type="submit"
                    value="Update Product"
                    className="bg-indigo-500 hover:bg-indigo-600 cursor-pointer text-white font-bold p-3 uppercase rounded-md w-full"
                />
            </form>
        </div>
    )
}
