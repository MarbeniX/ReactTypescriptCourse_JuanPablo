import DrinkCard from "../Components/DrinkCard"
import { useAppStore } from "../Stores/useappStore"
import { useMemo } from "react"

export default function FavoritesPage() {
    const favorites = useAppStore((state) => state.favorites)
    const hasFavorites = useMemo(() => favorites.length > 0, [favorites])

    return (
        <>
            <h1 className="text-6xl font-extrabold">Favorites</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 my-10 gap-10">
                {!hasFavorites && <p className="text-2xl my-10 text-center">No favorites yet</p>}

                {favorites.map((drink) => (
                    <DrinkCard key={drink.idDrink} drink={drink} />
                ))}
            </div>
        </>
    )
}
