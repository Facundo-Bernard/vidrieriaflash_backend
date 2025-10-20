import mongoose from "mongoose";

const anuncioSchema = new mongoose.Schema({
    titulo: {type: String, required: true},
    descripcion: {type: String, required: true}
})

const Anuncio = mongoose.model ("Anuncio", anuncioSchema)
export default Anuncio