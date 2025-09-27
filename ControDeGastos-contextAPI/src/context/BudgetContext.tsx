import { createContext, Dispatch, ReactNode, useMemo, useReducer } from "react"
import { BudgetActions, budgetReducer, BudgetState, initialState } from "../reducers/budgetReducer"

type BudgetContextProps = {              
    state: BudgetState
    dispatch: Dispatch<BudgetActions>
    totalExpenses: number
    remainingBudget: number
}                                                 

type BudgetProviderProps = {                /*Se crea el provider de donde vienen los dados (del reducer) */
    children: ReactNode
}

export const BudgetContext = createContext<BudgetContextProps>(null!)     /*Se crea el contexto */

export const BudgetProvier = ({children} : BudgetProviderProps) => {                            /*Se crea el provider de donde vienen los dados (del reducer) */
    const [state, dispatch] = useReducer(budgetReducer, initialState)     /*Se puede instanciar un useEffect, useState, pero trabajaremos con el reducer */
    
    const totalExpenses = useMemo(() => state.expenses.reduce((total, expense) => expense.amount + total, 0) ,[state.expenses])
    const remainingBudget = state.budget - totalExpenses

    return(
        <BudgetContext.Provider                                           /*Contexto y provider no saben uno del otro así que se contectan aqui */
            value={{
                state, 
                dispatch,
                totalExpenses,
                remainingBudget
            }}
        >
            {children}
        </BudgetContext.Provider>
    )
}