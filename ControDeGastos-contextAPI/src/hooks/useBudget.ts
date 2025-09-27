import { useContext } from "react"
import { BudgetContext } from "../context/BudgetContext"

export const useBudget = () => {    /*se crea este hook asi que ya no se tiene que llamar useContext y pasarle el context, directamente importar context */
    const context = useContext(BudgetContext)
    if(!context){
        throw new Error('useBudget must be used within a BudgetProvider')
    }
    return context
}