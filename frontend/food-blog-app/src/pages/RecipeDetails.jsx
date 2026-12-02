import { useState } from "react";
import { useLoaderData } from "react-router-dom";
import axios from "axios";
import { FaStar } from "react-icons/fa";

function RecipeDetails() {
  const recipe = useLoaderData();
  const [avgRating, setAvgRating] = useState(recipe.averageRating || 0);
  const [totalRatings, setTotalRatings] = useState(recipe.ratings?.length || 0);
  const [hoverStar, setHoverStar] = useState(0);

  // Submit Star Rating
  const handleRate = async (starValue) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first to rate this recipe!");
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost:5000/recipe/rate/${recipe._id}`,
        { rating: starValue },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAvgRating(res.data.averageRating);
      setTotalRatings(res.data.totalRatings);
      alert(`You rated this recipe ${starValue} star(s)!`);
    } catch (error) {
      console.error(error);
      alert("Error submitting rating. Please try logging in again.");
    }
  };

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

      {/* Average Rating Display */}
      <center>
        <p style={{ fontSize: "18px", margin: "8px 0" }}>
          <FaStar style={{ color: "#ffc107", verticalAlign: "middle" }} />{" "}
          <strong>{avgRating}</strong> / 5 ({totalRatings} {totalRatings === 1 ? "rating" : "ratings"})
        </p>
      </center>

      <p>
        <strong>Cooking Time:</strong> {recipe.time}
      </p>

      <h2>Ingredients</h2>
      <p>{recipe.ingredients.join(", ")}</p>

      <h2>Instructions</h2>
      <p>{recipe.instructions}</p>

      {/* Interactive Rate This Recipe Box */}
      <div className="rate-box">
        <h3>Rate this Recipe:</h3>
        <div className="stars-container">
          {[1, 2, 3, 4, 5].map((star) => (
            <FaStar
              key={star}
              size={28}
              onClick={() => handleRate(star)}
              onMouseEnter={() => setHoverStar(star)}
              onMouseLeave={() => setHoverStar(0)}
              style={{
                cursor: "pointer",
                marginRight: "6px",
                transition: "0.2s",
                color: star <= (hoverStar || Math.round(avgRating)) ? "#ffc107" : "#ccc",
              }}
            />
          ))}
        </div>
      </div>

      {/* Print and Share Buttons at Bottom Right */}
      <div className="recipe-action-buttons">
        <button onClick={printRecipe}>Print Recipe</button>
        <button onClick={shareRecipe}>Share Recipe</button>
      </div>

      <style>
        {`
          .rate-box {
            margin-top: 25px;
            padding: 15px;
            border-radius: 8px;
            background-color: #f9f9f9;
            display: inline-block;
          }

          .rate-box h3 {
            margin: 0 0 10px 0;
            font-size: 16px;
            color: #213547;
          }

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
            .recipe-action-buttons, .rate-box {
              display: none !important;
            }
          }
        `}
      </style>
    </div>
  );
}

export default RecipeDetails;
