import { useLoaderData } from "react-router-dom";

function RecipeDetails() {
  const recipe = useLoaderData();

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

      <ul>
        {recipe.ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h2>Instructions</h2>

      <p>{recipe.instructions}</p>
    </div>
  );
}

export default RecipeDetails;