//Objetos
const producto = {
    nombre: "Monitor 20 Pulgadas",
    precio: 300
}

console.log(producto);
console.table(producto);

console.log(producto.nombre);

const {nombre, precio} = producto
console.log(nombre);
console.log(precio);

//Objeto literal. Cuando ambos se llaman igual se puede hacer de la siguiente manera, solo aplica cuando son iguales
const autenticado = true
const usuario = "Juan"

const nuevoObjeto = {
    autenticado,//autenticado: autenticado,
    usuario//usuario: usuario
}

console.log(nuevoObjeto);