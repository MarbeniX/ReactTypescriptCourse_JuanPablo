import { useState, ChangeEvent, useMemo, FormEvent } from "react"
import { useBudget } from "../hooks/useBudget"

export default function BudgetForm() {
    /*Se necesita un state local para validar el formulario y luego pasarlo en el reducer */
    const [budget, setBudget] = useState(0) 
    /*use reducer retornaba un arreglo, pero como aqui es un customHook, se usan llaves */
    const { dispatch } = useBudget()

    /*Se crea una fucnión para poder renderizar la información del input */
    const handleChange = (e : ChangeEvent<HTMLInputElement>) => {
        setBudget(parseInt(e.target.value))
    }
    /*Cuando el usuario escriba (cambie budget) se valida el form */
    const isValid = useMemo(() => {
        return isNaN(budget) || budget <= 0
    }, [budget])

    const handleSubmit = (e : FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        dispatch({type: 'add_budget', payload: {budget}})
    }

    return (
        <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="flex flex-col space-y-5">
                <label htmlFor="budget" className="text-4xl text-blue-600 font-bold text-center">
                    Definir presupuesto
                </label>
                <input 
                    id="budget"
                    type="number" 
                    className="w-full bg-white border border-gray-200 p-2"
                    placeholder="Define tu presupuesto"
                    name="budget"
                    /*Para poder ver el input en el Browser, se pone el state temporal */
                    value={budget}
                    onChange={handleChange}
                />
            </div>
            <input
                type="submit"
                value='Definir presupuesto'
                className="bg-blue-600 hover:bg-blue-700 cursor-pointer w-full p-2 text-white font-black uppercase disabled:opacity-40"
                disabled={isValid}
            />
        </form>
    )
}
