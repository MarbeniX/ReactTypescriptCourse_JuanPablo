import { Product } from "@/app/generated/prisma"
import { formatCurrency, getImagePath } from "@/src/utils"
import Image from "next/image"
import AddProductButton from "./AddProductButton"

type ProductCardProps = {
    product: Product
}

export default function ProductCard({product}: ProductCardProps) {
    return (
        <div className="border bg-white border-white">
            <Image
                src={getImagePath(product.image)}
                alt={`Producto ${product.name}`}
                width={400}
                height={500}
            />

            <div className="p-5">
                <h3 className="text-2xl font-bold">{product.name}</h3>
                <p className="text-4xl font-black mt-5 text-amber-500">{formatCurrency(product.price)}</p>
                <AddProductButton
                    product={product}
                />
            </div>
        </div>
    )
}
