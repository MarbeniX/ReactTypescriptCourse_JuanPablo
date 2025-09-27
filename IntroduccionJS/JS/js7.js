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

const carrito = {
    cantidad: 1,
    ...producto //Spread operator
}
console.log(carrito)
s
const carrito2 = {
    cantidad: 2,
    producto: {...producto},
    cliente: {...cliente}
}
console.log(carrito2)


//Estos dos de aqui abajo son lo mismo
const carrito3 = {
    cantidad: 3,
    ...producto,
    ...cliente
}
console.log(carrito3)

const carrito4 = Object.assign(producto,cliente)
console.log(carrito4)