//Eventos del DOM - clicks

const heading = document.querySelector('.heading');

heading.addEventListener('mouseenter', function(){
    heading.textContent = 'entrar Heading al dar click'
})
heading.addEventListener('mouseleave', function(){
    heading.textContent = 'salir Heading al dar click'
})
heading.textContent = 'Nuevo Heading';

//Sucede lo mismo que el ejemplo anterior
const enlaces = document.querySelectorAll('.navegacion a');
enlaces.forEach(enlace => {
                                    //e reporta el evento
    enlace.addEventListener('click', (e) => {
        //seguimos teniendo el salto, se tiene una acción por default
            //Trata de visitar en enlace pero no esta
            //Siempre hay acciones por default, algunos elementos los tienen
        e.preventDefault(); //Tu tienes un comporateminto por default, no lo hagas
        //En lugar de que un formulario se envie, se puede verificar antes
        console.log(e)
        console.log(e.target)
        e.target.textContent = 'Cambiado';
        console.log('diste click en un enlace...')
    })
})