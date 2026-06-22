// ==================== SERVICIO DE RESERVAS ====================

const API_URL_RESERVAS = "http://localhost:8080/paseoapi/v1/reservas"

// FUNCION ASINCRONA PARA GUARDAR
async function guardarReserva(datos) {
    let respuesta = await fetch(API_URL_RESERVAS, {
      method: "POST",
      headers: {"Content-Type" : "application/json"},
      body: JSON.stringify(datos)
    })
    if(!respuesta.ok){
      let error = await respuesta.json()
      throw new Error(error.message)
    }
    return await respuesta.json()
}

// FUNCION ASINCRONA PARA ELIMINAR
async function eliminarReserva(id) {
      let respuesta = await fetch(API_URL_RESERVAS + "/" + id,{
      method: "DELETE",
    })
    if(!respuesta.ok){
      let error = await respuesta.json()
      throw new Error(error.message)
    }
    // No hay contenido en la respuesta 204
    return null
}

// FUNCION ASINCRONA PARA LISTAR
async function listarReservas() {
      let respuesta = await fetch(API_URL_RESERVAS, {
      method: "GET"
    })
    if(!respuesta.ok){
      let error = await respuesta.json()
      throw new Error(error.message)
    }
    return await respuesta.json()
}

// FUNCION ASINCRONA PARA ACTUALIZAR
async function modificarReserva(id, datos) {
      let respuesta = await fetch(API_URL_RESERVAS + "/" + id,{
      method: "PUT",
      headers: {"Content-Type" : "application/json"},
      body: JSON.stringify(datos)
    })
    if(!respuesta.ok){
      let error = await respuesta.json()
      throw new Error(error.message)
    }
    return await respuesta.json()
}
