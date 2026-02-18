console.log('Hello Wolrd');

console.log(2*9);


// Buscar o botão pelo Id
var btnDark = document.getElementById('btnDark');

// Adicionat o evento de click no botão
btnDark.addEventListener('click', function(){

    // mudamos a cor do body para preto
    document.body.style.backgroundColor = "black";

    // log apenas para monitorar a execução do nosso código no console.
    console.log('Mudando para dark mode!');
    
});

// Busca o botão pelo Id
var btnLight = document.getElementById('btnLight');

// Adiciona o evento de click no botão
btnLight.addEventListener('click', function(){


//  Altera a cor do body  para branco
document.body.style.backgroundColor = "white";

// log para monitorar a execução do nosso código no console
console.log('Mudando para light mode!');

});
