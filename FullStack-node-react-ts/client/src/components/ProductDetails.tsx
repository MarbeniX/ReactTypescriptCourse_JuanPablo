import { formatCurrency } from "../helpers"
import { Product } from "../schemas"
import { useNavigate, Form, ActionFunctionArgs, redirect, useFetcher } from "react-router-dom"
import { deleteProduct } from "../services/ProductService"

type ProductDetailsProps = {
    product: Product
}

export async function action ({params} : ActionFunctionArgs){
    if(params.id !== undefined){
        await deleteProduct(+params.id)
        return redirect('/')        
    }
}

export default function ProductDetails({product} : ProductDetailsProps) {
    const navigate = useNavigate()
    const fetcher = useFetcher()

    return (
        <tr className="border-b ">
            <td className="p-3 text-lg text-gray-800">
                {product.name}
            </td>
            <td className="p-3 text-lg text-gray-800">
                {formatCurrency(product.price)}
            </td>
            <td className="p-3 text-lg text-gray-800">
                <fetcher.Form method="POST">
                    <button
                        type="submit"
                        name="id"
                        value={product.id}
                        className={`${product.availability ? 'bg-green-600' : 'bg-red-600'} text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center cursor-pointer`}
                    >
                        {product.availability ? 'Disponible' : 'No disponible'}
                    </button>
                </fetcher.Form>
            </td>
            <td className="p-3 text-lg text-gray-800 ">
                <div className="flex gap-2 items-center">
                    <button
                        onClick={() => navigate(`/products/${product.id}/edit`)}
                        className="bg-indigo-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center cursor-pointer"
                    >
                        Editar
                    </button>

                    <Form
                        className="w-full"
                        method='POST'
                        action={`/products/${product.id}/delete`}
                        onSubmit={(e) => {
                            if( !confirm('Are you sure you want to delete this product?')){
                                e.preventDefault()
                            }
                        }}
                    >
                        <input 
                            type="submit" 
                            className="bg-red-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center hover:cursor-pointer"
                            value='Delete'
                        />
                    </Form>
                </div>
            </td>
        </tr> 
    )
}
