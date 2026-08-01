import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [filterTime, setFilterTime] = useState("");
  const navigate = useNavigate();

  // check login
  const token = localStorage.getItem("token");
  const isLogin = !!token;

  useEffect(() => {
    const fetchRecipes = async () => {
      const res = await axios.get("http://localhost:5000/recipe");
      setRecipes(res.data);
    };
    fetchRecipes();
  }, []);

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.title.toLowerCase().includes(search.toLowerCase());
    const matchesTime = filterTime ? Number(recipe.time) <= Number(filterTime) : true;
    return matchesSearch && matchesTime;
  });

  const handleDelete = async (id) => {
    if (!isLogin) return;
    await axios.delete(`http://localhost:5000/recipe/${id}`);
    setRecipes((prev) => prev.filter((recipe) => recipe._id !== id));
  };

  // Inline styles
  const pageStyle = {
    width: "90%",
    margin: "6rem auto 2rem",
    padding: "20px",
    background: "#fff",
    borderRadius: "14px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
  };

  const headerStyle = {
    fontSize: "28px",
    fontWeight: "700",
    color: "#213547",
    marginBottom: "20px",
    textAlign: "center",
  };

  const filterContainer = {
    display: "flex",
    gap: "15px",
    marginBottom: "25px",
    justifyContent: "center",
  };

  const inputStyle = {
    padding: "10px 16px",
    borderRadius: "12px",
    border: "2px solid #d1d5db",
    fontSize: "15px",
    outline: "none",
    transition: "all 0.3s ease",
    boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
  };

  const selectStyle = {
    padding: "10px 16px",
    borderRadius: "12px",
    border: "2px solid #d1d5db",
    fontSize: "15px",
    outline: "none",
    transition: "all 0.3s ease",
    boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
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
  };

  const imgStyle = {
    width: "50%",
    height: "160px",
    objectFit: "fill",
    borderRadius: "10px",
    marginBottom: "10px",
  };

  const titleStyle = {
    fontSize: "18px",
    fontWeight: "600",
    color: "#213547",
    marginBottom: "8px",
  };

  const timeStyle = {
    fontSize: "14px",
    fontWeight: "500",
    color: "#2c4860",
    marginBottom: "10px",
  };

  const actionStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  };

  const buttonStyle = {
    padding: "6px 12px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    transition: "all 0.3s ease",
  };

  const editBtnStyle = {
    ...buttonStyle,
    background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
    color: "#fff",
  };

  const deleteBtnStyle = {
    ...buttonStyle,
    background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
    color: "#fff",
  };

  return (
    <div style={pageStyle}>
      <h2 style={headerStyle}>All Recipes</h2>

      <div style={filterContainer}>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={inputStyle}
        />

        <select
          value={filterTime}
          onChange={(e) => setFilterTime(e.target.value)}
          style={selectStyle}
        >
          <option value="">Filter by time</option>
          <option value="15">Less than 15 min</option>
          <option value="30">Less than 30 min</option>
          <option value="45">Less than 45 min</option>
          <option value="60">Less than 60 min</option>
        </select>
      </div>

      <div style={gridStyle}>
        {filteredRecipes.map((recipe) => (
          <div
            key={recipe._id}
            style={cardStyle}
            onDoubleClick={() => navigate(`/recipe/${recipe._id}`)} // ✅ Double click opens RecipeDetails
          >
            <img
              src={`http://localhost:5000/images/${recipe.coverImage}`}
              alt={recipe.title}
              style={imgStyle}
            />
            <h3 style={titleStyle}>{recipe.title}</h3>
            <p style={timeStyle}>Time: {recipe.time} min</p>

            {isLogin && (
              <div style={actionStyle}>
                <button
                  style={editBtnStyle}
                  onClick={() => navigate(`/editRecipe/${recipe._id}`)}
                >
                  Edit
                </button>
                <button
                  style={deleteBtnStyle}
                  onClick={() => handleDelete(recipe._id)}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
