import express from "express"
import Producto from "../models/producto.js"

const router = express.Router();

//obtener todos
router.get("/",async (req, res)=> {

    const productos = await Producto.find();
    res.json(productos);
});

// Crear nuevo
router.post("/", async (req,res) =>{
    const nuevoProducto = new Producto(req.body);  
    await nuevoProducto.save();
    res.json(nuevoProducto);

})

export default router;