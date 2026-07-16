import express from "express";
import{REGISTER,
    LOGIN

} from "../controllers/authController.js"

const router=express.Router();
/*la liste dans le crud */
router.post("/login",LOGIN);

/*chercher une note */
router.post("/register", REGISTER);



export default router;