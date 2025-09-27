import { ReactNode, PropsWithChildren } from 'react'

type ErrorMessageProps = {
    children: ReactNode
}

/*Puede ser cualquier de los 2 */
export default function ErrorMessage({children} : PropsWithChildren | ErrorMessageProps) {
    return (
        <p className="bg-red-600 p-2 text-white font-bold text-sm text-center">
            {children}
        </p>
    )
}
