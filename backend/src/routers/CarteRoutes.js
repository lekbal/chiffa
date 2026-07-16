import express from "express";
import {
  getallcartes,
  createCarte,
  updateCarte,
  searcheCarte
} from "../controllers/CartesController.js";

//import  verifyToken  from "../middlerware/auth.js";

const router = express.Router();

// 🔒 protéger toutes les routes
//router.use(verifyToken);

/* la liste dans le crud */
router.get("/", getallcartes);

/* chercher une note */
router.get("/search", searcheCarte);

/* création dans le crud */
router.post("/", createCarte);

/* update dans le crud */
router.put("/update/:id", updateCarte);

export default router;