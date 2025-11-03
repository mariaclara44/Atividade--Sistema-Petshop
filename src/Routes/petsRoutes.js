import { Router } from "express";
import * as PetController from './../Controllers/petsController.js'

const router = Router();

// Rotas Get e GetById 
router.get("/", PetController.listarTodos);
router.get("/:id", PetController.listaUm);
router.post("/", PetController.criar);
router.delete ("/:id", PetController.apagar );
router.put ("/:id", PetController.atualizar);

export default router;
