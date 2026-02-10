import Carte from "../models/cartes.js"

                    /*la liste dans le crud */
                    export async function  getallcartes (_, res)   {
                    try {
                        const cartes = await Carte.find().sort({etat: -1 });// c est invers contrairement a 1
                      // c est invers contrairement a 1
                        res.status(200).json(cartes)
                    } catch (error) {
                        console.error(error);
                        res.status(500).json({message:"ooops somthing went wrong in the server !!!",error})
                    }
                    }

                    /*entrer dans le crud */
                    export async function  createCarte (req, res) {
                        try {
                            let {numass,etat}=req.body;
                            etat=true;
                            const carte = new Carte({numass,etat}); 
                            const savedcarte= await carte.save();
                                res.status(201).json(savedcarte);

                        } catch (error) {
                            console.error(error);
                            return res.status(500).json({message:"ooops somthing went wrong in the server !!!",error})
                        }
                    }
                    //update a carte
                    export async function updateCarte(req,res){
                        try { 
                            let {numass,etat}=req.body;
                            
                            
                            const upcarte= await Carte.findByIdAndUpdate(req.params.id,{numass,etat},{ runValidators: true});
                            if(!upcarte){

                                res.status(400).json({message:"carte introuvable "});                              
                            }
                            return res.status(200).json({message:"carte updated"});


                        } catch (error) {
                            console.error(error);
                            console.log("somthiong went wrong in the update");
                        }
                    }

                    export async function searcheCarte(req,res) {

                        try {
                            const numass = req.query.numass;
                        const carte = await Carte.findOne({ numass });
                            if (!carte) {
                            return res.status(404).json({message:"carte introuvable"});
                            }
                            res.status(200).json(carte);


                            
                        } catch (error) {
                           
                           console.error(error);

                        }

                    }



                    


