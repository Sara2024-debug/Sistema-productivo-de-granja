const form = document.getElementById("formRegistro")

form.addEventListener("submit", function(e){

e.preventDefault()

let vacas = Number(document.getElementById("vacas").value) || 0
let leche = Number(document.getElementById("leche").value) || 0
let gallinas = Number(document.getElementById("gallinas").value) || 0
let huevos = Number(document.getElementById("huevos").value) || 0
let cerdos = Number(document.getElementById("cerdos").value) || 0
let lechones = Number(document.getElementById("lechones").value) || 0

const datos = {vacas,leche,gallinas,huevos,cerdos,lechones}

localStorage.setItem("datosGranja", JSON.stringify(datos))

actualizarSistema()

})


function actualizarSistema(){

let datos = JSON.parse(localStorage.getItem("datosGranja"))

if(!datos) return


document.getElementById("totalVacas").textContent = datos.vacas
document.getElementById("totalGallinas").textContent = datos.gallinas
document.getElementById("totalCerdos").textContent = datos.cerdos


document.getElementById("statLeche").textContent = datos.leche
document.getElementById("statHuevos").textContent = datos.huevos
document.getElementById("statLechones").textContent = datos.lechones


document.getElementById("lecheSemana").textContent = datos.leche * 7
document.getElementById("lecheMes").textContent = datos.leche * 30

document.getElementById("huevosSemana").textContent = datos.huevos * 7
document.getElementById("huevosMes").textContent = datos.huevos * 30

document.getElementById("lechonesMes").textContent = datos.lechones


generarAlertas(datos)

}


function generarAlertas(datos){

let lista = document.getElementById("listaAlertas")

lista.innerHTML=""

if(datos.leche < 20){

lista.innerHTML += "<li>⚠ Producción de leche baja</li>"

}

if(datos.gallinas < 5){

lista.innerHTML += "<li>⚠ Pocas gallinas registradas</li>"

}

if(datos.cerdos === 0){

lista.innerHTML += "<li>⚠ No hay registro de cerdos</li>"

}

}


actualizarSistema()
