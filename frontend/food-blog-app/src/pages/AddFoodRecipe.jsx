import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AddFoodRecipe() {

    const [recipeData, setRecipeData] = useState({
        title: "",
        time: "",
        category: "Veg",
        ingredients: "",
        instructions: "",
        file: null
    })

    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    // Handle input changes
    const onHandleChange = (e) => {

        const { name, value, files } = e.target

        const val = name === "file" ? files[0] : value

        setRecipeData(prev => ({
            ...prev,
            [name]: val
        }))

        setMessage("")
    }

    // Handle form submission
    const onHandleSubmit = async (e) => {

        e.preventDefault()
        setMessage("")

        // Check required fields
        if (!recipeData.title.trim()) {
            setMessage("Title cannot be empty")
            return
        }

        if (!recipeData.ingredients.trim()) {
            setMessage("Ingredients cannot be empty")
            return
        }

        if (!recipeData.instructions.trim()) {
            setMessage("Instructions cannot be empty")
            return
        }

        if (!recipeData.file) {
            setMessage("Please select a recipe image")
            return
        }

        try {

            setLoading(true)

            // Create FormData
            const formData = new FormData()

            formData.append("title", recipeData.title)
            formData.append("time", recipeData.time)
            formData.append("category", recipeData.category)
            formData.append("ingredients", recipeData.ingredients)
            formData.append("instructions", recipeData.instructions)
            formData.append("file", recipeData.file)

            await axios.post(
                "http://localhost:5000/recipe",
                formData,
                {
                    headers: {
                        authorization: "bearer " + localStorage.getItem("token")
                    }
                }
            )

            navigate("/")

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Unable to add recipe. Please try again."
            )

        } finally {
            setLoading(false)
        }
    }


    return (
        <div className='container'>

            <form className='form' onSubmit={onHandleSubmit}>

                <div className='form-control'>
                    <label>Title</label>

                    <input
                        type="text"
                        className='input'
                        name="title"
                        value={recipeData.title}
                        onChange={onHandleChange}
                    />
                </div>


                <div className='form-control'>
                    <label>Time</label>

                    <input
                        type="text"
                        className='input'
                        name="time"
                        value={recipeData.time}
                        onChange={onHandleChange}
                    />
                </div>


                <div className='form-control'>
                    <label>Category</label>

                    <select
                        className='input'
                        name="category"
                        value={recipeData.category}
                        onChange={onHandleChange}
                    >
                        <option value="Veg">Veg</option>
                        <option value="Non-Veg">Non-Veg</option>
                    </select>
                </div>


                <div className='form-control'>
                    <label>Ingredients</label>

                    <textarea
                        className='input-textarea'
                        name="ingredients"
                        rows="5"
                        value={recipeData.ingredients}
                        onChange={onHandleChange}
                    />
                </div>


                <div className='form-control'>
                    <label>Instructions</label>

                    <textarea
                        className='input-textarea'
                        name="instructions"
                        rows="5"
                        value={recipeData.instructions}
                        onChange={onHandleChange}
                    />
                </div>


                <div className='form-control'>
                    <label>Recipe Image</label>

                    <input
                        type="file"
                        className='input'
                        name="file"
                        accept="image/*"
                        onChange={onHandleChange}
                    />
                </div>


                {/* Display validation or backend message */}
                {message && (
                    <p style={{
                        color: "red",
                        marginTop: "10px"
                    }}>
                        {message}
                    </p>
                )}


                <button type="submit" disabled={loading}>
                    {loading ? "Adding Recipe..." : "Add Recipe"}
                </button>

            </form>

        </div>
    )
}
