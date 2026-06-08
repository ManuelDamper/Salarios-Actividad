import {Schema, model} from "mongoose";

const Esqueleto_de_tabla = new Schema({
    Nombre:String,
    Salario:Number,
    Materia:String,

})
export const Tabla = new model ("Tabla de Maestros", Esqueleto_de_tabla)
