import express from "express";
import {
  createProduit,
  getProduits,
  getProduitById,
  createPara,
  updateProduit,
  deleteProduit
} from "../controllers/produitController.js";

import  verifyToken  from "../middlerware/auth.js";

const router = express.Router();
// 🔒 protéger toutes les routes
//router.use(verifyToken);


router.post("/", createProduit);
router.post("/para", createPara);
router.get("/", getProduits);
router.get("/:id", getProduitById);
router.put("/:id", updateProduit);
router.delete("/:id", deleteProduit);

export default router;