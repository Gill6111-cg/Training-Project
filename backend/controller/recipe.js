const Recipes=require("../models/recipe")
const multer  = require('multer')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, './public/images')
    },
    filename: function (req, file, cb) {
      const filename = Date.now() + '-' + file.fieldname
      cb(null, filename)
    }
  })
  
  const upload = multer({ storage: storage })

const getRecipes=async(req,res)=>{
    const recipes=await Recipes.find()
    return res.json(recipes)
}

const getRecipe=async(req,res)=>{
    const recipe=await Recipes.findById(req.params.id)
    res.json(recipe)
}

const addRecipe = async (req, res) => {
    try {
        const { title, ingredients, instructions, time } = req.body

        if (!title?.trim() || !ingredients?.trim() || !instructions?.trim()) {
            return res.status(400).json({
                message: "Title, ingredients and instructions cannot be empty"
            })
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please select a recipe image"
            })
        }

        const newRecipe = await Recipes.create({
            title,
            ingredients: ingredients.split(",").map(item => item.trim()).filter(Boolean),
            instructions,
            time,
            coverImage: req.file.filename,
            createdBy: req.user.id
        })

        return res.status(201).json({
            message: "Recipe added successfully",
            recipe: newRecipe
        })

    } catch (error) {
        return res.status(500).json({
            message: "Error adding recipe"
        })
    }
}
const editRecipe=async(req,res)=>{
    const {title,ingredients,instructions,time}=req.body 
    let recipe=await Recipes.findById(req.params.id)

    try{
        if(recipe){
            let coverImage=req.file?.filename ? req.file?.filename : recipe.coverImage
            await Recipes.findByIdAndUpdate(req.params.id,{...req.body,coverImage},{new:true})
            res.json({title,ingredients,instructions,time})
        }
    }
    catch(err){
        return res.status(404).json({message:err})
    }
    
}
const deleteRecipe=async(req,res)=>{
    try{
        await Recipes.deleteOne({_id:req.params.id})
        res.json({status:"ok"})
    }
    catch(err){
        return res.status(400).json({message:"error"})
    }
}
const rateRecipe = async (req, res) => {
    try {
        const { rating } = req.body;
        const userId = req.user.id || req.user._id; // Matches your JWT payload

        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ message: "Rating must be between 1 and 5" });
        }

        const recipe = await Recipes.findById(req.params.id); // Use your exact imported model name
        if (!recipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        // Check if user already rated this recipe
        const existingIndex = recipe.ratings.findIndex(
            (r) => r.userId.toString() === userId.toString()
        );

        if (existingIndex !== -1) {
            recipe.ratings[existingIndex].value = Number(rating); // Update old rating
        } else {
            recipe.ratings.push({ userId, value: Number(rating) }); // Add new rating
        }

        // Recalculate average rating
        const total = recipe.ratings.reduce((sum, item) => sum + item.value, 0);
        recipe.averageRating = Number((total / recipe.ratings.length).toFixed(1));

        await recipe.save();
        return res.status(200).json({
            message: "Rating saved",
            averageRating: recipe.averageRating,
            totalRatings: recipe.ratings.length
        });
    } catch (err) {
        return res.status(500).json({ message: "Error saving rating", error: err.message });
    }
};

module.exports={getRecipes,getRecipe,addRecipe,editRecipe,deleteRecipe,  rateRecipe,upload}