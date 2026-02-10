import mongoose, { Schema } from "mongoose";

const cartesShema= new mongoose.Schema({

   
   
    numass: {
    type: String,
    required: false,
    match: /^[0-9]{10}$/,
    minlength: 10,
    maxlength: 10,
    unique: true, 
    },
    etat:{
        type:Boolean,
        required:true,
    }
},
    {timestamps:true}

  



);

 const Carte = new  mongoose.model("cartes",cartesShema);
  export default Carte ;