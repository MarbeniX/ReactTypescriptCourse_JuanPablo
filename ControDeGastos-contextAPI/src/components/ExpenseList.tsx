import { useMemo } from "react"
import { useBudget } from "../hooks/useBudget"
import ExpesDitail from "./ExpesDitail"

export default function ExpenseList() {
    const { state } = useBudget()

    
    const filterExpense = state.currentCategory ? state.expenses.filter(expense => expense.category === state.currentCategory) : state.expenses
    
    const isEmtpy = useMemo(() => filterExpense.length === 0, [state.expenses])
    
    return (
        <div className="bg-white shadow-lg rounded-lg p-10 mt-10">
            {isEmtpy ? <p className="text-gray-600 text-2xl font-bold">No hay gastos</p> : (
                <>
                    <p className="text-gray-600 text-2xl font-bold my-5">Listado de gastos:</p>
                    {filterExpense.map(expense => (
                        <ExpesDitail
                            key={expense.id}
                            expense={expense}
                        />
                    ))}
                </>
            )}
        </div>
    )
}
