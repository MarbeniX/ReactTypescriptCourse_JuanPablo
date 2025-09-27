const producto = {
    nombre: "Monitor 20 Pulgadas",
    precio: 300,
    disponible: false
}
producto.disponible = true;
console.log(producto)
producto.imagen = 'imagen.png'
//En algunos casos escribes un objeto vacio y luego se va llenando
console.log(producto)

//Eliminar propiedades de un objeto
delete producto.precio;

//Como evitar que se modifique un objeto
    //No puedes agregar ningun valor, agregar o eliminar
Object.freeze(producto);

//No puedes agregar ni eliminar pero si modificar
Object.seal(producto); 