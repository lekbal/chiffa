import express from "express";
import{getallcartes,
        createCarte,
        updateCarte,
        searcheCarte

} from "../controllers/CartesController.js"

const router=express.Router();
/*la liste dans le crud */
router.get("/",getallcartes);

/*chercher une note */
router.get("/search", searcheCarte);
/*creation dans le crud */
router.post("/",createCarte);
/*update dans le crud */
router.put("/update/:id",updateCarte);


export default router;