function entrar(){

let nombre =
document.getElementById("nombre").value;

let apellido =
document.getElementById("apellido").value;

let dni =
document.getElementById("dni").value;

let password =
document.getElementById("password").value;

let error =
document.getElementById("error");


// DATOS CORRECTOS

let nombreCorrecto = "julieta";

let apellidoCorrecto = "galvan";

let dniCorrecto = "47666035";


// CONTRASEÑA
// DESPUÉS LA CAMBIAMOS

let contraseña = "21/09/20...";



if(

nombre.toLowerCase() == nombreCorrecto &&

apellido.toLowerCase() == apellidoCorrecto &&

dni == dniCorrecto &&

password == contraseña

){

document.getElementById("login")
.style.display = "none";

document.getElementById("carta")
.classList.remove("oculto");

}else{

error.innerHTML =
"Datos incorrectos ❤️";

}

}