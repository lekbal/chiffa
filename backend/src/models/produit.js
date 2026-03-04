import mongoose from "mongoose";
import { type } from "os";

const produitSchema = new mongoose.Schema(
{
  nom: {
    type: String,
    required: true
  },

  type: {
    type: Boolean,
    required: true
  },

  quan_res: {
    type: Number,
    required: true
  },

  quant_besion: {
    type: Number,
    required: true
  },

  etat: {
    type: Boolean,
    required: true
  },

  note: {
    type: String
  },
  chez:{
    type:String,
    required:false
  },
  quant_dem:{
    type:Number,
    required: true,
    default: 0
  }
},
{
  timestamps: true
}
);

const Produit = mongoose.model("Produit", produitSchema);

export default Produit;