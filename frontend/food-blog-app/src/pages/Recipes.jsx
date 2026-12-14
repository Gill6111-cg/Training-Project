import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { BsStopwatchFill } from "react-icons/bs";
import { FaHeart } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [filterTime, setFilterTime] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [isFavRecipe, setIsFavRecipe] = useState(false); // used to re-render when a heart is toggled
  const [hoveredId, setHoveredId] = useState(null); // card currently under the mouse
  const navigate = useNavigate();

  // check login
  const token = localStorage.getItem("token");
  const isLogin = !!token;

  // favourites (same "fav" key used in RecipeItems)
  let favItems = JSON.parse(localStorage.getItem("fav")) ?? [];

  useEffect(() => {
    const fetchRecipes = async () => {
      const res = await axios.get("http://localhost:5000/recipe");
      setRecipes(res.data);
    };
    fetchRecipes();
  }, []);

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesTime = filterTime
      ? Number(recipe.time) <= Number(filterTime)
      : true;

    const matchesCategory = filterCategory
      ? (recipe.category || "Veg") === filterCategory
      : true;

    return matchesSearch && matchesTime && matchesCategory;
  });

  const handleDelete = async (id) => {
    if (!isLogin) return;
    await axios.delete(`http://localhost:5000/recipe/${id}`);
    setRecipes((prev) => prev.filter((recipe) => recipe._id !== id));
  };

  const favRecipe = (item) => {
    let filterItem = favItems.filter((recipe) => recipe._id !== item._id);
    favItems =
      favItems.filter((recipe) => recipe._id === item._id).length === 0
        ? [...favItems, item]
        : filterItem;
    localStorage.setItem("fav", JSON.stringify(favItems));
    setIsFavRecipe((pre) => !pre);
  };

  // Responsive inline styles
  const pageStyle = {
    width: "min(95%, 1200px)",
    boxSizing: "border-box",
    margin: "clamp(4rem, 8vw, 6rem) auto 2rem",
    padding: "clamp(12px, 3vw, 24px)",
    background: "#fff",
    borderRadius: "14px",
    boxShadow: "0 0 28px 6px rgba(134, 239, 172, 0.45)", // light green glow around the big box
  };

  const headerStyle = {
    fontSize: "clamp(22px, 4vw, 30px)",
    fontWeight: "700",
    color: "#213547",
    marginBottom: "20px",
    textAlign: "center",
  };

  const filterContainer = {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginBottom: "25px",
    justifyContent: "center",
  };

  const controlStyle = {
    flex: "1 1 200px",
    maxWidth: "320px",
    boxSizing: "border-box",
    padding: "10px 16px",
    borderRadius: "12px",
    border: "2px solid #d1d5db",
    fontSize: "15px",
    outline: "none",
    transition: "all 0.3s ease",
    boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
  };

  const gridStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "clamp(12px, 2vw, 20px)",
  };

  const cardStyle = {
    background: "#fff",
    borderRadius: "14px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
    overflow: "hidden",
    transition: "all 0.3s ease",
    cursor: "pointer",
    textAlign: "center",
    padding: "15px",
    boxSizing: "border-box",
    flex: "0 1 240px",
    maxWidth: "100%",
  };

  // hover effect: card lifts up and grows slightly
  const cardHoverStyle = {
    transform: "translateY(-8px) scale(1.03)",
    boxShadow: "0 14px 32px rgba(0,0,0,0.2)",
  };

  const imgStyle = {
    width: "100%",
    aspectRatio: "4 / 3",
    objectFit: "fill",
    borderRadius: "10px",
    marginBottom: "10px",
    display: "block",
  };

  const titleStyle = {
    fontSize: "clamp(16px, 2.5vw, 18px)",
    fontWeight: "600",
    color: "#213547",
    margin: "0 0 8px",
    wordBreak: "break-word",
  };

  const badgeStyle = (category) => ({
    fontSize: "12px",
    fontWeight: "600",
    padding: "2px 10px",
    borderRadius: "6px",
    display: "inline-block",
    marginBottom: "10px",
    backgroundColor: (category || "Veg") === "Veg" ? "#dcfce7" : "#fee2e2",
    color: (category || "Veg") === "Veg" ? "#166534" : "#991b1b",
  });

  const timeStyle = {
    fontSize: "clamp(13px, 2vw, 14px)",
    fontWeight: "500",
    color: "#2c4860",
    margin: "0 0 10px",
  };

  // row holding stopwatch + time on the left, rating in the middle, and heart on the right
  const metaRowStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
    margin: "0 0 10px",
  };

  const timeInnerStyle = {
    ...timeStyle,
    margin: 0,
    display: "flex",
    alignItems: "center",
    gap: "6px",
  };

  const ratingStyle = {
    ...timeStyle,
    margin: 0,
    display: "flex",
    alignItems: "center",
    gap: "4px",
    fontWeight: "600",
  };

  const heartStyle = (isFav) => ({
    fontSize: "20px",
    cursor: "pointer",
    color: isFav ? "red" : "#9ca3af",
    transition: "all 0.3s ease",
    flexShrink: 0,
  });

  return (
    <div style={pageStyle}>
      <h2 style={headerStyle}>All Recipes</h2>

      <div style={filterContainer}>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={controlStyle}
        />

        <select
          value={filterTime}
          onChange={(e) => setFilterTime(e.target.value)}
          style={controlStyle}
        >
          <option value="">Filter by time</option>
          <option value="15">Less than 15 min</option>
          <option value="30">Less than 30 min</option>
          <option value="45">Less than 45 min</option>
          <option value="60">Less than 60 min</option>
        </select>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          style={controlStyle}
        >
          <option value="">All Categories</option>
          <option value="Veg">🟢 Veg</option>
          <option value="Non-Veg">🔴 Non-Veg</option>
        </select>
      </div>

      <div style={gridStyle}>
        {filteredRecipes.map((recipe) => (
          <div
            key={recipe._id}
            style={
              hoveredId === recipe._id
                ? { ...cardStyle, ...cardHoverStyle }
                : cardStyle
            }
            onMouseEnter={() => setHoveredId(recipe._id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => navigate(`/recipe/${recipe._id}`)}
          >
            <img
              src={`http://localhost:5000/images/${recipe.coverImage}`}
              alt={recipe.title}
              style={imgStyle}
            />

            <h3 style={titleStyle}>{recipe.title}</h3>

            <span style={badgeStyle(recipe.category)}>
              {(recipe.category || "Veg") === "Veg" ? "🟢 Veg" : "🔴 Non-Veg"}
            </span>

            <div style={metaRowStyle}>
              <p style={timeInnerStyle}>
                <BsStopwatchFill />
                {recipe.time} min
              </p>

              {/* Average Star Rating */}
              <p style={ratingStyle}>
                <FaStar style={{ color: "#ffc107", fontSize: "16px" }} />
                {recipe.averageRating ? recipe.averageRating : "0"}
              </p>

              <FaHeart
                onClick={(e) => {
                  e.stopPropagation(); // don't open the recipe when the heart is clicked
                  favRecipe(recipe);
                }}
                style={heartStyle(favItems.some((res) => res._id === recipe._id))}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
