import express from "express";
import dns from "dns";
import CarteRoute from "./src/routers/CarteRoutes.js";
import ProduitRoute from "./src/routers/ProduitRoutes.js";
import { db } from "./src/config/db.js";
import dotenv from "dotenv";
import cors from "cors";
import auth from "./src/routers/auth.js"
import cookieParser from "cookie-parser";

dotenv.config();

// ✅ DNS (optionnel)
dns.setServers(['1.1.1.1']); 

const app = express();

app.use(cookieParser());


// ✅ Middleware
app.use(express.json());

// ✅ CORS config
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    
  })
);

// ✅ Routes
app.use("/carte", CarteRoute);
app.use("/produits", ProduitRoute);
app.use("/auth", auth);

// ✅ Lancer serveur après DB
db()
  .then(() => {
    app.listen(3000, () => {
      console.log("🚀 Server running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.error("❌ DB connection failed:", err);
  });