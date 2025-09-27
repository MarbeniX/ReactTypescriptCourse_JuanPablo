//Fetch API request

const url = 'https://jsonplaceholder.typicode.com/comments';

fetch(url) //Trato de conectarme
    .then((response) => { //Si tengo una respuesta la quiero como un json
        if(response.ok){
            return response.json();
        }
        throw new Error('Request failed!');
        console.log(response);
        return response.json();
    }) //Espera que termine la respuesta
    .then((data) => { //Una vez que finalice tenemos acceso a los datos
        console.log(data);
    })
    .catch(error => { //Cuando haya problemas de red proceso fetch/catch
        console.log(error)
    });