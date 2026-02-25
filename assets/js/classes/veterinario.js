export default class Veterinario{
    constructor(nombreUsuario, password){
        this.nombreUsuario = nombreUsuario
        this.password = password
    }

    pacientes = []

    agregarPaciente(mascota){
        this.pacientes.push(mascota)
    }

    consultarRegistro(){
        const nombresPacientes = []
        alert(`las mascotas ingresadas por ${this.nombreUsuario} son:`)
        for(let i=0;i<this.pacientes.length;i++){
            nombresPacientes.push(this.pacientes[i].nombre)
        }
        alert(`${nombresPacientes}`)
    }
}
