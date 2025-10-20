import express from "express"
import Anuncio from "../models/anuncios.js";

const router = express.Router();

//obtener todos
router.get("/",async (req, res)=> {

    const anuncios = await Anuncio.find();
    res.json(anuncios);
});

// Crear nuevo
router.post("/", async (req,res) =>{
    const nuevoAnuncio = new Anuncio(req.body);  
    await nuevoAnuncio.save();
    res.json(nuevoAnuncio);

})

// Eliminar anuncio por ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const anuncioEliminado = await Anuncio.findByIdAndDelete(id);
    if (!anuncioEliminado) {
      return res.status(404).json({ message: "Anuncio no encontrado" });
    }
    res.json({ message: "Anuncio eliminado correctamente", anuncio: anuncioEliminado });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar Anuncio", error });
  }
});

export default router;