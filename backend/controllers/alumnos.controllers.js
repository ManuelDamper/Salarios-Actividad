import{Tabla} from "../models/alumnos.model.js"

Tabla.create({
    Nombre:"Coffee",
    Edad: 20,
    Materia: "Todas"
})

export const test = () => console.log("llamando el controlador en app")