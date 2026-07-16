import Produit from "../models/produit.js";


  // CREATE avec vérification medoc
export const createProduit = async (req, res) => {
  try {

    const { nom, quan_res } = req.body;

    // vérifier si produit existe
    const existingProduit = await Produit.findOne({ nom });

    if (existingProduit) {
      return res.status(200).json({
        message: "Le produit existe déjà. Voulez-vous modifier la quantité ?",
        produit: existingProduit,
        confirmUpdate: true
      });
    }

    // créer produit
    const produit = new Produit(req.body);
    const savedProduit = await produit.save();

    res.status(201).json({
      message: "Produit créé avec succès",
      produit: savedProduit
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};

  // CREATE avec vérification para
export const createPara = async (req, res) => {
  try {

    const { nom, quan_res } = req.body;

    // vérifier si produit existe
    const existingProduit = await Produit.findOne({ nom });

    if (existingProduit) {
      return res.status(200).json({
        message: "Le produit existe déjà. Voulez-vous modifier la quantité ?",
        produit: existingProduit,
        confirmUpdate: true
      });
    }

    // créer produit
    const produit = new Produit(req.body);
    produit.type=false;
    const savedProduit = await produit.save();

    res.status(201).json({
      message: "Produit créé avec succès",
      produit: savedProduit
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};

// GET ALL
export const getProduits = async (req, res) => {
  try {
const produits = await Produit.find().sort({ etat: 1 });
    res.status(200).json(produits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ONE
export const getProduitById = async (req, res) => {
  try {
    const produit = await Produit.findById(req.params.id);
    res.status(200).json(produit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
export const updateProduit = async (req, res) => {
  try {
    const produit = await Produit.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        etat: true
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!produit) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    res.status(200).json(produit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
export const deleteProduit = async (req, res) => {
  try {
    await Produit.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Produit supprimé" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};





