import { Router } from "express";
import * as PetController from './../Controllers/petsController.js'

const router = Router();

// Rotas Get e GetById 
router.get("/", PetController.listarTodos);
router.get("/:id", PetController.listaUm);

export default router;
