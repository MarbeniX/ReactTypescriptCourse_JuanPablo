const producto = {
    nombre: "Monitor 20 Pulgadas",
    precio: 300,
    disponible: false
}

const cliente = {
    nombre: "Juan",
    prmeium: true,
    direccion: {
        calle: "Calle México"
    }
}

const {nombre} = producto
//Accede a la variable pero le cambia el nombre, mantienes el valor.
    //Se instalan dependencias y cuando retorna valores se llaman igual 
const {nombre : nombreCliente, direccion: {calle}} = cliente
console.log(nombre)
console.log(nombreCliente)
console.log(calle)


