function validar(){

let cedula = document.getElementById("cedula").value;
cedula = cedula.replace(/-/g,"");

if(cedula.length != 11 || isNaN(cedula)){
document.getElementById("resultado").innerText = "CÉDULA ES INCORRECTA";
return;
}

let suma = 0;
let multiplicador = [1,2,1,2,1,2,1,2,1,2];

for(let i=0; i<10; i++){

let num = cedula[i] * multiplicador[i];

if(num > 9){
num = Math.floor(num/10) + (num%10);
}

suma += num;
}

let digito = (10 - (suma % 10)) % 10;

if(digito == cedula[10]){
document.getElementById("resultado").innerText = "CÉDULA ES CORRECTA";
}else{
document.getElementById("resultado").innerText = "CÉDULA ES INCORRECTA";
}

}

function limpiar(){

document.getElementById("cedula").value = "";
document.getElementById("resultado").innerText = "";

}