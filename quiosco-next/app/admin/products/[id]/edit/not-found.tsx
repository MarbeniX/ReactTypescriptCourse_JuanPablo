import Titulo from "@/components/ui/Titulo";
import Link from "next/link";

export default function NotFoundPage() {
    return (
        <div className="text-center">
            <Titulo>Product not found</Titulo>
            <Link
                href="/admin/products"
                className="cursor-pointer text black bg-amber-500 hover:bg-amber-600 px-10 py-3 text-xl text-center rounded-md font-bold transition-colors"
            >
                Go back to products
            </Link>
        </div>
    )
}
