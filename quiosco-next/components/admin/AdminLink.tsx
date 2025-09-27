"use client"

import { Link as LinkType } from "@/src/types"
import Link from "next/link"
import { usePathname } from "next/navigation"

type AdminLayoutProps = {
    link: LinkType  
}

export default function AdminLink({link}: AdminLayoutProps) {
    const pathname = usePathname()
    const isActive = pathname.startsWith(link.url)

    return (
        <Link
            href={link.url}
            className={`${isActive ? 'bg-amber-300' : ''} font-bold text-lg border-t border-gray-200 p-3 last-of-type:border-b text-center`}
            target={link.blank ? "_blank" : ""}
        >
            {link.text}
        </Link>
    )
}
