import Pagination from "@/components/products/Pagination";
import ProductSearchForProducts from "@/components/products/ProductSearchForProducts";
import ProductTable from "@/components/products/ProductTable";
import Titulo from "@/components/ui/Titulo";
import { prisma } from "@/src/lib/prisma";
import Link from "next/link";
import { redirect } from "next/navigation";

async function ProductsCount(){
    const count = await prisma.product.count()
    return count
}

async function GetProducts(page: number, pageSize: number) {
    const skip = (page - 1) * pageSize;
    const products = await prisma.product.findMany({
        take: pageSize,
        skip,
        include: {
            category: true,
        }
    })
    return products;
}

export default async function ProductsPage({searchParams}: {searchParams: {page: string}}) {
    const page = +searchParams.page || 1  
    const pageSize = 10                                         

    if(page < 1) redirect('/admin/products')
    const productsData =  GetProducts(page, pageSize)
    const totalProductsData =  ProductsCount()
    const [products, totalProducts] = await Promise.all([productsData, totalProductsData])
    const totalPages = Math.ceil(totalProducts / pageSize)
    if(page > totalPages) redirect('/admin/products')

    return (
        <>
            <Titulo>
                Products
            </Titulo>

            <div className="flex flex-col gap-3 lg:flex-row lg:justify-between">
                <Link 
                    href={`/admin/products/new`}
                    className="bg-amber-400 w-full lg:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer "
                >Create product</Link>
                <ProductSearchForProducts/>
            </div>

            <ProductTable
                products={products}
            />

            <Pagination
                page={page}
                totalPages={totalPages}
            />
        </>
    )
}
