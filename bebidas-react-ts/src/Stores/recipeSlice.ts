import { StateCreator } from "zustand"
import { getCategories, getRecipeById, getRecipes } from "../Services/RecipeService"
import type { Categories, Drink, Drinks, Recipe, SearchFilter } from "../Types"

export type RecipesSliceType = {
    categories: Categories
    drinks: Drinks
    selectedRecipe: Recipe
    modal: boolean
    fetchCategories: () => Promise<void>
    searchRecipes: (searchFilters: SearchFilter) => Promise<void>
    selectRecipe: (id: Drink['idDrink']) => Promise<void>
    toggleModal: () => void
    closeModal: () => void
}

export const createRecipesSlice : StateCreator<RecipesSliceType> = (set) => ({
    categories: {
        drinks: []
    },
    drinks: {
        drinks: []
    },
    selectedRecipe: {} as Recipe
    ,
    modal: false,
    fetchCategories: async() => {
        const categories = await getCategories()
        set({
            categories : categories
        })
    },
    searchRecipes: async(filters) => {
        const drinks = await getRecipes(filters)
        set({
            drinks : drinks
        })
    },
    selectRecipe: async(id) => {
        const recipe = await getRecipeById(id)
        set({
            selectedRecipe : recipe
        })
    },
    toggleModal: () => {
        set((state) => ({
            modal: !state.modal
        }))
    },
    closeModal: () => {
        set({
            selectedRecipe: {} as Recipe
        })
    }
})