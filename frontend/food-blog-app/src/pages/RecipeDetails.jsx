import { useLoaderData } from "react-router-dom";

function RecipeDetails() {
  const recipe = useLoaderData();

  // Print Recipe
  const printRecipe = () => {
    window.print();
  };

  // Share Recipe
  const shareRecipe = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert("Recipe link copied successfully!");
    } catch (error) {
      alert("Unable to copy recipe link.");
    }
  };

  return (
    <div className="recipe-details-page">
      <img
        src={`http://localhost:5000/images/${recipe.coverImage}`}
        alt={recipe.title}
        className="recipe-image"
      />

      <center><h1>{recipe.title}</h1></center>

      <p>
        <strong>Cooking Time:</strong> {recipe.time}
      </p>

      <h2>Ingredients</h2>

      <p>{recipe.ingredients.join(", ")}</p>

      <h2>Instructions</h2>

      <p>{recipe.instructions}</p>

      {/* Print and Share Buttons at Bottom Right */}
      <div className="recipe-action-buttons">
        <button onClick={printRecipe}>Print Recipe</button>
        <button onClick={shareRecipe}>Share Recipe</button>
      </div>

      <style>
        {`
          .recipe-action-buttons {
            display: flex;
            justify-content: flex-end;
            gap: 12px;
            margin-top: 30px;
            margin-bottom: 20px;
          }

          .recipe-action-buttons button {
            padding: 10px 20px;
            border: none;
            border-radius: 8px;
            background-color: #213547;
            color: white;
            font-size: 15px;
            cursor: pointer;
            transition: 0.3s;
          }

          .recipe-action-buttons button:hover {
            background-color: #7fd8b8;
            color: #213547;
          }

          @media print {
            .recipe-action-buttons {
              display: none !important;
            }
          }
        `}
      </style>
    </div>
  );
}

export default RecipeDetails;