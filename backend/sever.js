import express from "express";
import dns from "dns";
import CarteRoute from "./src/routers/CarteRoutes.js";
import ProduitRoute from "./src/routers/ProduitRoutes.js";

// Forcer les DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);



import { db } from "./src/config/db.js";
import dotenv from "dotenv";
import cors from "cors"

dotenv.config()
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173", // allow your frontend origin
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
app.use("/carte",CarteRoute);
app.use("/produits",ProduitRoute);





db().then(()=>{
app.listen(3000, (req,res) => {
  console.log("this is earth ,roger");
});
});