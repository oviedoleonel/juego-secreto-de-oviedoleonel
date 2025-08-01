
let numeroSecreto = 0;
let intentos = 0;
let listanumeroSorteado = [];
let numeroMaximo = 5;

function asignarTextoElemento(elemento, texto){
let elementoHTLM =document.querySelector(elemento);
elementoHTLM.innerHTML =texto;

}

function intentoDeUsuario(){
let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);

if(numeroUsuario===numeroSecreto){
    asignarTextoElemento("p", `felicidades acertaste en ${intentos} ${intentos==1 ? "vez" : "veces"}`);
    //activar boton e nuevo juegp solo si gana
    document.querySelector("#reiniciar").removeAttribute("disabled");

    }else if(numeroUsuario>numeroSecreto){
        asignarTextoElemento("p", "el numero secreto es mas bajo");}
        else{
            asignarTextoElemento("p", "el numero secreto es mas alto"); }

            intentos++
            LimpiarCaja();
        
}

function LimpiarCaja(){
    document.querySelector("#valorUsuario").value = '';
    
}

function GenerarNumSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1

console.log(numeroGenerado);
console.log(listanumeroSorteado);


if(listanumeroSorteado.length == numeroMaximo){
    asignarTextoElemento("p", "ya sorteaste todos los numeros posible")}

    else if (listanumeroSorteado.includes(numeroGenerado) ){
        return GenerarNumSecreto();

    } else{ listanumeroSorteado.push(numeroGenerado)
        return numeroGenerado;
    }
} 


function extructuraInicial(){
asignarTextoElemento( "h1", "juego del numero secreto");
asignarTextoElemento("p", `pone un numero del 1 al ${numeroMaximo}`);
numeroSecreto = GenerarNumSecreto();
intentos = 1;
}

function reiniciarJuego() {
    extructuraInicial();
    LimpiarCaja();
    document.querySelector("#reiniciar").setAttribute("disabled", "true");

    
}
extructuraInicial(); 



/*
//1-Crear una función que muestre "¡Hola, mundo!" en la consola.

function saludo(){
     console.log("hola Mundo");
}
     saludo(); //

//Crear una función que reciba un nombre como parámetro y muestre "¡Hola, [nombre]!" en la consola.

     function nombre(nombre){
        console.log(`hola ${nombre}`)
        }
     nombre("leo")//
//Crear una función que reciba un número como parámetro y devuelva el doble de ese número

function dobleDelNumero(numero){
    return numero * 2;

}
let resultadDoble = dobleDelNumero(8);
console.log(resultadDoble);

//Crear una función que reciba tres números como parámetros y devuelva su promedio
function promedio(numero1, numero2, numero3){
    return (numero1 + numero2 + numero3) / 3;

}
let calcularPromedio = promedio(8, 8 , 9);
console.log(calcularPromedio); 

//Crear una función que reciba dos números como parámetros y devuelva el mayor de ellos

function encontrarMayor(a, b) {
  return a > b ? a : b;
}

let numeroMayor = encontrarMayor(16, 25);
console.log(numeroMayor); 

// Crear una función que reciba un número como parámetro y devuelva el resultado de multiplicar ese número por sí mismo.

 function numeroXDos(numero){
    return numero * numero;
}
let resultado = numeroXDos(5)
console.log(resultado); */




// let listaGenerica = [];

/* let lenguagesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin','Python'];

lenguagesDeProgramacion.push(  'Java', 'Ruby', 'GoLang');


function mostrarLenguagesSeparadamente() {
    let i = 0;
  while (i < lenguagesDeProgramacion.length) {
    console.log(lenguagesDeProgramacion[i]);
     i++
  }
}

mostrarLenguagesSeparadamente();

function lenguagesDeProgramacionEnOrdenInverso(){
let inverso = lenguagesDeProgramacion.length -1
while( inverso >= 0 ){
    console.log(lenguagesDeProgramacion[inverso]);
    inverso--
}

}
lenguagesDeProgramacionEnOrdenInverso(); */