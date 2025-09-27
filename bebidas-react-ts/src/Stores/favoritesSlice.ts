import { StateCreator } from "zustand";
import { Recipe } from "../Types";
import { createNotificationSlice, NotificaionSliceType } from "./notificationSlice";

export type FavoritesSliceType = {
    favorites: Recipe[]
    handleClickFavorite: (recipe: Recipe) => void
    loadFromStorage: () => void
}

export const createFavoritesSlice : StateCreator<FavoritesSliceType & NotificaionSliceType, [], [], FavoritesSliceType> = (set, get, api) => ({
    favorites: [], 
    handleClickFavorite: (recipe) => {
        if(get().favorites.some((fav) => fav.idDrink === recipe.idDrink)) {
            set((state) => ({
                favorites: state.favorites.filter((fav) => fav.idDrink !== recipe.idDrink)
            }))
            createNotificationSlice(set, get, api).showNotification({
                text: 'Removed from favorites',
                error: false
            })
        }else{
            set((state) => ({
                favorites: [...state.favorites, recipe]
            }))
            createNotificationSlice(set, get, api).showNotification({
                text: 'Added to favorites',
                error: false
            })
        }
        localStorage.setItem('favorites', JSON.stringify(get().favorites))
    },
    loadFromStorage:() => {
        const storedFavorites = localStorage.getItem('favorites')
        if(storedFavorites){
            set({
                favorites: JSON.parse(storedFavorites)
            })
        }
    }
})