class UsuarioAdmin {
    constructor(url) {
        this.usuarios = []

        this.obtenerDatos(url)
    }

    obtenerDatos(url) {
        const xhr = new XMLHttpRequest()
        xhr.open("GET", url, true)
        xhr.onload = () => {

            if (xhr.status === 200) {

                this.usuarios = JSON.parse(xhr.responseText)
                console.log("Datos cargados correctamente.")
            } else {
                console.error("Error al cargar datos")
            }
        };
        xhr.send()
    }

    _buscarUsuario() {
        const nombreBusqueda = prompt("Ingresa el nombre y apellido del usuario:")

        const usuario = this.usuarios.find(u => u.name.toLowerCase() === nombreBusqueda.toLowerCase())
        if (!usuario) {
            console.warn("Usuario no encontrado.")
            return null
        }
        return usuario
    }



    listarNombres() {
        console.log("Lista de Usuarios")
        this.usuarios.forEach(u => console.log(u.name))
    }

    infoBasica() {
        const u = this._buscarUsuario()
        if (u) console.log(`Username: ${u.username}, Email: ${u.email}`)
    }


    listarDireccion() { 
        const u = this._buscarUsuario()
        if (u) {
            console.log("Dirección: ", u.address)
    
        }
    }


    infoAvanzada() {
        const u = this._buscarUsuario()
        if (u) {
            console.log(`Tel: ${u.phone}, Web: ${u.website}`)
            console.log("Compañía:", u.company)
    
        }
    
    }

    listarCompanias() {
    
        console.log("Compañías")
        this.usuarios.forEach(u => {
            console.log(`${u.company.name}: "${u.company.catchPhrase}"`)
    
        })
    }

    listarNombresOrdenados() {
        const nombres = this.usuarios.map(u => u.name).sort()
    
        console.log(" Nombres Ordenados (A-Z)")
        nombres.forEach(n => console.log(n))
    
    }
}

const admin = new UsuarioAdmin('https://jsonplaceholder.typicode.com/users')