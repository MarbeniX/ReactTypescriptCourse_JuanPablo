//Manipular elementos html con JS
const heading = document.querySelector('.heading');
const enlace = document.querySelectorAll('.navegacion a');

heading.textContent = 'Nuevo Heading';
console.log(heading.textContent);
heading.id = 'newId';

//delete no funciona con querySelector
heading.removeAttribute('class');

//querySelectorAll tienes que ingresar por posición
enlace[0].textContent = 'Nuevo enlace';
//Iterar sobre los elementos para seleccionarlos 
enlace.forEach(enlace => enlace.textContent = 'Nuevo texto');
console.log(enlace)
