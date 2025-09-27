const tecnologias = ['HTML', 'CSS', 'JS', 'React', 'Node.js']
tecnologias[4] = 'Next.js' 
tecnologias[5] = 'Next.js' 
tecnologias[10] = 'Next.js' 
tecnologias.push('React Native')
//En react siempre hay que escribir codigo que no modifique los estados/valores de State
console.table(tecnologias)


//¿Que se hace en su lugar?
    //Toma una copia de lo que hay en tecnoglocias, le meto un nuevo dato
    //Crea un nuego arreglo y no modifica el original
const nuevoArreglo = [...tecnologias, 'React Native']
console.log(nuevoArreglo)
const nuevoArreglo2 = ['React Native', ...tecnologias]
console.log(nuevoArreglo2)


//Eliminar el primer elemento
    //Elimina el primer elemento del primer arreglo
tecnologias.shift()
console.table(tecnologias) 

//filter al ser propio de los arreglos, tech sera cada uno de los elementos del arreglo
const tecnologias2 = tecnologias.filter(function(tecH){
    //filter te permite sacar elementos a base de una condición, si la condición se cumple se guarda en el nuevo arreglo
    if(tecH === "HTML"){
        return tecH
    }
})   
console.table(tecnologias2)


//¿Como modificamos el ultimo elemento
tecnologias[4] = "React Native"
console.log(tecnologias)
    //Pero esto es mutable, como se hace para que no sea mutable


    //Map no es mutable, es muy recomendable usar
const tecnologias3 = tecnologias.map(function(tecH){
    if(tecH== "Node.js"){
        return "Node.js"
    }else{
        return tecH
    }
})
console.log(tecnologias3)