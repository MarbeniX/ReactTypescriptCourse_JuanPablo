import { DraftProductSchema, Product, ProductListSchema, ProductSchema } from "../schemas"
import { safeParse } from "valibot"
import axios from "axios"
import { toBoolean } from "../helpers";

type ProductData = {
    [k: string]: FormDataEntryValue;
}

export async function addProduct(data : ProductData) {
    try{
        const result  = safeParse(DraftProductSchema, {
            name: data.name,
            price: +data.price
        })
        if(result.success){
            const url = `${import.meta.env.VITE_API_URL}/api/products`
            await axios.post(url, {
                name: result.output.name,
                price: result.output.price
            })
        }else{
            throw new Error('Invalid data')
        }
    }catch(e){
        console.error(e)
    }
}

export async function getProducts(){
    try{
        const url = `${import.meta.env.VITE_API_URL}/api/products`
        const {data} = await axios(url)
        const result = safeParse(ProductListSchema, data.data)
        if(result.success){
            return result.output
        }
    }catch(error){
        console.error(error)    
    }
}

export async function getProductsByID(id : Product['id']){
    try{
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        const {data} = await axios(url)
        const result = safeParse(ProductSchema, data.data)
        if(result.success){
            return result.output
        }
    }catch(error){
        console.error(error)    
    }
}

export async function updateProduct( data : ProductData, id : Product['id']){
    try{

        const result = safeParse(ProductSchema, {
            id : id,
            name: data.name,
            price: +data.price,
            availability: toBoolean(data.availability.toString())
        })
        if(result.success){
            const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
            await axios.put(url, result.output)  
        }
    }catch(error){
        console.error(error)
    }
}

export async function deleteProduct( id: Product['id']){
    try{
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        await axios.delete(url)
    }catch(error){
        console.error(error)
    }
}

export async function updateAvailability(id: Product['id']){
    try{
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        await axios.patch(url)
    }catch(error){
        console.error(error)
    }
}