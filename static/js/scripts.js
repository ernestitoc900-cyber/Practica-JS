function mayor_que(){
    let numero1 = parseInt(document.getElementById("valor1").value);
    let numero2 = parseInt(document.getElementById("valor2").value);
    if(numero1 > numero2){
        alert("El " + numero1 + " mayor")
    }
    else{
        alert("El " + numero2 + " menor")
    }
}

function saludo() {
   const humano = document.getElementById("texto-nombre").value;
   alert("Hello world," + humano);
}

function sumar(){
    let numero1 = parseInt(document.getElementById("numero1").value);
    let numero2 = parseInt(document.getElementById("numero2").value);
    let suma = numero1 + numero2;
    alert("La suma es " + suma);
}