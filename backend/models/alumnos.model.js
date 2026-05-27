import {Schema, model} from "mongoose";

const Esqueleto_de_tabla = new Schema({
    nombre:String,
    Edad:Number,
    Materia:String,

})

export const Tabla = new model ("Tabla de alumnos reprobados", Esqueleto_de_tabla)
