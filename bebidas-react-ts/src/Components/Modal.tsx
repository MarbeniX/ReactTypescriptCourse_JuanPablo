import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { useAppStore } from '../Stores/useappStore';

export default function Modal() {
    const modal = useAppStore((state) => state.modal)
    const toggleModal = useAppStore((state) => state.toggleModal)
    const closeModal = useAppStore((state) => state.closeModal)
    const selectedRecipe = useAppStore((state) => state.selectedRecipe)
    const handleClickFavorite = useAppStore((state) => state.handleClickFavorite)
    const favorites = useAppStore((state)=> state.favorites)

    const renderIngredientes = () => {
      const ingredients = []
      for(let i = 1; i < 6 ; i++){
        const ingredient = selectedRecipe[`strIngredient${i}` as keyof typeof selectedRecipe]
        const measure = selectedRecipe[`strMeasure${i}` as keyof typeof selectedRecipe]
        if(ingredient && measure){
          ingredients.push(
            <li key={i} className='text-lg font-normal'>{ingredient} - {measure}</li>
          )
        }
      }
      return ingredients
    }

  return (
    <>
      <Transition appear show={modal} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={() => {
          closeModal()
          toggleModal()
        }}>
          <Transition.Child
            as={Fragment}
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leaveFrom="opacity"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 opacity-50 bg-black" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl sm:p-6" >
                  <Dialog.Title as="h3" className="text-gray- text-4xl font-extrabold my-5 text-center">
                    {selectedRecipe.strDrink}
                  </Dialog.Title>

                  <img src={selectedRecipe.strDrinkThumb} alt={`Imagen bebida ${selectedRecipe.strDrink}`} className='mx-auto w-96' />

                  <Dialog.Title as="h3" className="text-gray-900 text-2xl font-extrabold my-5">
                    Ingredientes y Cantidades
                  </Dialog.Title>

                  {renderIngredientes()}

                  <Dialog.Title as="h3" className="text-gray-900s text-2xl font-extrabold my-5">
                    Instrucciones
                  </Dialog.Title>

                  <p className='text-lg'>{selectedRecipe.strInstructions}</p>

                  <div className="mt-5 flex justify-between gap-4">
                    <button onClick={() => {closeModal();toggleModal()}} type='button' className="w-full rounded bg-gray-600 p-3 font-bold uppercase text-white shadow hover:bg-gray-500">Cerrar</button>
                    <button onClick={() => handleClickFavorite(selectedRecipe)} type='button' className="w-full rounded bg-orange-600 p-3 font-bold uppercase text-white shadow hover:bg-orange-500">
                      {favorites.find((favorite) => favorite.idDrink === selectedRecipe.idDrink) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                    </button>
                  </div>

                </Dialog.Panel>
              </Transition.Child>

            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}