// ==================== SERVICIO DE ESPACIOS ====================

const API_URL_ESPACIOS = "http://localhost:8080/paseoapi/v1/espacios"

// FUNCION ASINCRONA PARA GUARDAR
async function guardarEspacio(datos) {
    let respuesta = await fetch(API_URL_ESPACIOS, {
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
async function eliminarEspacio(id) {
      let respuesta = await fetch(API_URL_ESPACIOS + "/" + id,{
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
async function listarEspacios() {
      let respuesta = await fetch(API_URL_ESPACIOS, {
      method: "GET"
    })
    if(!respuesta.ok){
      let error = await respuesta.json()
      throw new Error(error.message)
    }
    return await respuesta.json()
}

// FUNCION ASINCRONA PARA ACTUALIZAR
async function modificarEspacio(id, datos) {
      let respuesta = await fetch(API_URL_ESPACIOS + "/" + id,{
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
