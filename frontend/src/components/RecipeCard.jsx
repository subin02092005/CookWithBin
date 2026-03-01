import React from 'react';
import { Link } from 'react-router-dom';

function RecipeCard({ recipe }) {
 
  const id = recipe.RecipeID || recipe.id;

  return (
    <div className="recipe-card">
      <div className="recipe-image-placeholder">
        <span>Image Here</span>
      </div>
      <div className="recipe-info">
        <h3>{recipe.title || recipe.Title}</h3>
        <p><strong>Prep time:</strong> {recipe.time || recipe.PrepTimeMinutes}</p>
        <p><strong>Difficulty:</strong> {recipe.difficulty || recipe.Difficulty}</p>
        
        {/* Replace the button with a Link */}
        <Link to={`/recipe/${id}`} className="view-btn" style={{display: 'block', textAlign: 'center', textDecoration: 'none'}}>
          View Recipe
        </Link>
      </div>
    </div>
  );
}

export default RecipeCard;