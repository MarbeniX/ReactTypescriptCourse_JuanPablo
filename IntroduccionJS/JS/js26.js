//Fetch API con Async/Await

const url = 'https://jsonplaceholder.typicode.com/comments';

const consultarAPI = async () => {
    //No hay manera de recibir un eror, por lo que se hace con un try catch
        //Se lee de derecha a izquierda
    //Realiza todas las siguientes alcciones y si alguna falla, da error
    try {
        const response = await fetch(url)
        if(!response.ok){
            throw new Error('Hubo un error')
        }
        const data = await response.json();
        console.log(data);
    }catch(error){
        //Si no quieres que muestre informaicón, agrega message
        console.log(error.message);
    }
}

consultarAPI();