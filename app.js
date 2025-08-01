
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



