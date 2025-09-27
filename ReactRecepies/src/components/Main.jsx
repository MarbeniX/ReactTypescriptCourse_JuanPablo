import '../css/Header.css'

export default function Main(){
    const ingredients = ["Chiken", "Oregano", "Tomatoes"]
    const ingredientListItems = ingredients.map(ingredient => (
        <li key={ingredient}>{ingredient}</li>
    ))

    function handleSubmit(){
        event.preventDefault()
        console.log("Form submitted")
        const formData = new FormData(event.currentTarget)
        const newIngredient = formData.get('ingredient')
        ingredient.push(newIngredient)
    }

    return(
        <main>
            <form onSubmit={handleSubmit} className="add-ingredient-form">
                <input
                    type="text" 
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name='ingredient'
                />
                <button>Add ingredient</button>
            </form>
            <u>
                {ingredientListItems}
            </u>
        </main>
    )
}