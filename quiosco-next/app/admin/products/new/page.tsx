import AddProductForm from '@/components/products/AddProductForm'
import ProductForm from '@/components/products/ProductForm'
import GoBackButton from '@/components/ui/GoBackButton'
import Titulo from '@/components/ui/Titulo'
import React from 'react'

export default function CreateNewProduct() {
    return (
        <>
            <Titulo>New product</Titulo>
            <GoBackButton/>
            
            <AddProductForm>
                <ProductForm/>    
            </AddProductForm>   
        </>
    )
}