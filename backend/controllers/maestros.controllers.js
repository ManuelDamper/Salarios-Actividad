import{Tabla} from "../models/maestros.model.js"

Tabla.create({
    Nombre:"Jesi",
    Salario: 2000,
    Materia: "Machine Learning"
})

export const test = () => console.log("llamando el controlador en app")