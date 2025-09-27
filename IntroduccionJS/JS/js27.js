//Performance API

const url = 'https://jsonplaceholder.typicode.com/comments';
const url2 = 'https://jsonplaceholder.typicode.com/todos';
const url3 = 'https://jsonplaceholder.typicode.com/photos';

const consultarAPI = async () => {
    //No hay manera de recibir un eror, por lo que se hace con un try catch
        //Se lee de derecha a izquierda
    //Realiza todas las siguientes alcciones y si alguna falla, da error
    try {
        //Puedes tener codigo que hace lo mismo y ver cual lo hace mas rapido 
        const inicio = performance.now();

        const response = await fetch(url)
        const data = await response.json();
        console.log(data);

        const response2 = await fetch(url2)
        const data2 = await response2.json();
        console.log(data2);

        const response3 = await fetch(url3)
        const data3 = await response3.json();
        console.log(data3);

        const fin = performance.now();
        console.log(`El resultado es ${fin - inicio} milisegundos`);
    }catch(error){
        //Si no quieres que muestre informaicón, agrega message
        console.log(error.message);
    }
}
consultarAPI();

const consultarAPI2 = async () => {
    try {
        const inicio = performance.now();
        //Inicio paralelo        
        const [response, response2, response3] = await Promise.all([fetch(url), fetch(url2), fetch(url3)])
        const [data, data2, data3] = await Promise.all([response.json(), response2.json(), response3.json()])

        console.log(data);
        console.log(data2);
        console.log(data3);

        const fin = performance.now();
        console.log(`El resultado es ${fin - inicio} milisegundos`);
    }catch(error){
        console.log(error.message);
    }
}
consultarAPI2();