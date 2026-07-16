import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Generate tokens
const generateAccessToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.ACCESS_TOKEN_EXPIRY });

const generateRefreshToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_REFRESH, { expiresIn: process.env.REFRESH_TOKEN_EXPIRY });

// REGISTER
export const REGISTER = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (await User.findOne({ email })) return res.status(400).json("Email déjà utilisé");

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashedPassword, role: role || "user" });
    await user.save();

    res.status(201).json({ message: "Utilisateur créé" });
  } catch {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// LOGIN
export async function LOGIN(req, res) {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });
   

    if (!user) return res.status(404).json("Utilisateur non trouvé");

    const validPassword = await bcrypt.compare(password, user.password);
 

    if (!validPassword) return res.status(400).json("Mot de passe incorrect");

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ token });
  } catch (err) {
    console.error("Login error:", err); // <-- THIS will show the real reason
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
}

// REFRESH TOKEN
export const REFRESH = async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.status(401).json({ message: "Access denied" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_REFRESH);
    const user = await User.findById(decoded.id);
    if (!user || user.refreshToken !== token) return res.status(403).json({ message: "Token invalide" });

    const newAccessToken = generateAccessToken(user);
    res.cookie("accessToken", newAccessToken, { httpOnly: true, secure: true, sameSite: "Strict", maxAge: 15 * 60 * 1000 })
      .json({ message: "Token refreshed" });
  } catch {
    res.status(403).json({ message: "Token invalide" });
  }
};

// LOGOUT
export const LOGOUT = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) return res.status(204).end();

    const decoded = jwt.verify(token, process.env.JWT_REFRESH);
    const user = await User.findById(decoded.id);
    if (user) {
      user.refreshToken = null;
      await user.save();
    }

    res.clearCookie("accessToken").clearCookie("refreshToken").json({ message: "Déconnecté" });
  } catch {
    res.status(500).json({ message: "Erreur serveur" });
  }
};