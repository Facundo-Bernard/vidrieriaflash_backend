import mongoose from "mongoose";

const productoSchema = new mongoose.Schema({
    titulo: {type: String, required: true},
    descripcion: {type: String, required: true},
    imagen: {type: String, required: true}
}
)

const  Producto = mongoose.model("Producto", productoSchema);
export default Producto