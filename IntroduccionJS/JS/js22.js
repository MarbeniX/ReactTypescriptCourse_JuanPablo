//Optinoal chaining ?
    //permite acceder a propiedades de objetos anidados sin tener que validar si existen

const alumno = {
    nombre: 'Juan',
    clase: 'Progra 1',
    aprobado: true,
    examenes: {
        examen1: 10,
        examen2: 9
    }
}

console.log(alumno.examenes?.examen1)
console.log('Despues de alumno')

//Nullish coalescing operator ??

const pagina = 10 ?? 1
console.log(pagina)