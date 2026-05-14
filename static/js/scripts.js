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