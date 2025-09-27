import { Drink } from "../Types"
import { useAppStore } from "../Stores/useappStore"

type DrinkCardProps = {
    drink: Drink
}

export default function DrinkCard({drink}: DrinkCardProps) {
    const selectRecipe =  useAppStore((state) => state.selectRecipe)
    const toggleModal =  useAppStore((state) => state.toggleModal)

    
    const handleClick = () => {
        selectRecipe(drink.idDrink)
        toggleModal()
    }

    return (
        <div className="border shadow-lg">
            <div className="overflow-hidden">
                <img src={drink.strDrinkThumb} alt={`Imagen de ${drink.strDrink}`} className="hover:scale-125 transition-transform hover:rotate-5"/>
            </div>
            
            <div className="p-5">
                <h2 className="text-2xl truncate">{drink.strDrink}</h2>
                <button onClick={handleClick} type="button" className="bg-orange-400 hover:bg-orange-500 mt-5 w-full p-3 font-bold text-white text-lg">Ver receta</button>
            </div>
        </div>
    )
}
