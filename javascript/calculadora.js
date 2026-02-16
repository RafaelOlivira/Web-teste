function somar(){
    let num1 = document.getElementsByName("num1")[0];
    let num2 = document.getElementsByName("num2")[0];
    if(num1 && num2){
        let val1 = parseFloat(num1.value) || 0     
        let val2 = parseFloat(num2.value) || 0     
        return val1 + val2;
    }else{
        return NaN;
    }
}

function multiplicar(){
    let num1 = document.getElementsByName("num1")[0];
    let num2 = document.getElementsByName("num2")[0];

    if(num1 && num2){
        let val1 = parseFloat(num1.value) || 0;
        let val2 = parseFloat(num2.value) || 0;
        return val1 * val2;
    }else{
        return NaN;
    }
}

function dividir(){
    let num1 = document.getElementsByName("num1")[0];
    let num2 = document.getElementsByName("num2")[0];

    if(num1 && num2){
        let val1 = parseFloat(num1.value) || 0;
        let val2 = parseFloat(num2.value) || 0;
        return val1 / val2;
    }else{
        return NaN;
    }
}

function subtrair(){
    let num1 = document.getElementsByName("num1")[0];
    let num2 = document.getElementsByName("num2")[0];

    if(num1 && num2){
        let val1 = parseFloat(num1.value) || 0;
        let val2 = parseFloat(num2.value) || 0;
        return val1 - val2;
    }else{
        return NaN;
    }
}

 
function resultado(){
    let operador = document.getElementById("operadores").value;

    if(operador == "somar"){
        var resultado = somar();
    }else if(operador == "dividir"){
        var resultado = dividir();
    }else if(operador == "multiplicar"){
        var resultado = multiplicar();
    }else{
        var resultado = subtrair();
    }
    let campoResultado = document.querySelector(".resultado");
    campoResultado.innerHTML=resultado;
}