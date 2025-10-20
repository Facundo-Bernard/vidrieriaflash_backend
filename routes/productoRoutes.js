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

// Eliminar producto por ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const productoEliminado = await Producto.findByIdAndDelete(id);
    if (!productoEliminado) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.json({ message: "Producto eliminado correctamente", producto: productoEliminado });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar producto", error });
  }
});


export default router;