import Mascota from "./classes/mascota.js"
import Veterinario from "./classes/veterinario.js"

const btnFormulario = document.querySelector("#btn-agregar-paciente")
const btnConsultarPacientes = document.querySelector("#consultar-pacientes")

const veterinarioUno = new Veterinario("juan", "abcd")
const veterinarioDos = new Veterinario("emilia", "1234aa")

let currentSession = 0

function iniciarSesion (){
    let usuario = prompt("ingresa el nombre de usuario")
    let clave = prompt("ingresa la contraseña")

    if(usuario == veterinarioUno.nombreUsuario && clave == veterinarioUno.password){
        alert(`bienvenido ${veterinarioUno.nombreUsuario}`)
        currentSession = 1

    } else if(usuario == veterinarioDos.nombreUsuario && clave == veterinarioDos.password){
        alert(`bienvenido ${veterinarioDos.nombreUsuario}`)
        currentSession = 2
    } else{
        alert("error, recarga la página por favor")
        currentSession = 0
    }
}
// iniciarSesion()

btnFormulario.addEventListener("click", (e) => {
    e.preventDefault()
    if(currentSession === 1){
        ingresarMascotaSesionActual(veterinarioUno)
    } else if(currentSession === 2){
        ingresarMascotaSesionActual(veterinarioDos)
    }
})

btnConsultarPacientes.addEventListener("click", (e) =>{
    e.preventDefault()
    if(currentSession === 1){
        listarMascotas(veterinarioUno)
    }else if(currentSession === 2){
        listarMascotas(veterinarioDos)
    }
})

function listarMascotas(id){
    id.consultarRegistro()
}

function ingresarMascotaSesionActual(id){
    const nombreMascotaInput = document.querySelector("#nombre-mascota").value
    const nombreTutorInput = document.querySelector("#nombre-tutor").value
    const newPet = new Mascota(nombreMascotaInput,nombreTutorInput,"nuevoIngreso")
    id.agregarPaciente(newPet)
    console.log(id.pacientes)
    alert(`${newPet.nombre} ingresó correctamente`)
}