import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function RecipeDetail() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5000/api/recipes/${id}`)
      .then((response) => {
        if (!response.ok) throw new Error('Recipe not found or server error');
        return response.json();
      })
      .then((data) => {
        setRecipe(data);
        setLoading(false);
        // initialize favorite state from localStorage
        try {
          const stored = localStorage.getItem(`fav_recipe_${data.RecipeID || data.id}`);
          setFavorite(!!stored);
        } catch (e) {}
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const toggleFavorite = () => {
    if (!recipe) return;
    const key = `fav_recipe_${recipe.RecipeID || recipe.id}`;
    try {
      if (favorite) {
        localStorage.removeItem(key);
        setFavorite(false);
      } else {
        localStorage.setItem(key, JSON.stringify({ id: recipe.RecipeID || recipe.id, title: recipe.Title || recipe.title }));
        setFavorite(true);
      }
    } catch (e) {
      console.error('Could not update favorites', e);
    }
  };

  if (loading) return <div className="loading">Đang tải... (Loading...)</div>;
  if (error) return <div className="error">{error}</div>;
  if (!recipe) return null;

  const imageUrl = recipe.Image || recipe.image || recipe.imageUrl || '';
  const title = recipe.Title || recipe.title || 'Untitled Recipe';
  const description = recipe.Description || recipe.description || '';
  const time = recipe.Time || recipe.time || recipe.cookTime || '';
  const servings = recipe.Servings || recipe.servings || recipe.portions || '';
  const difficulty = recipe.Difficulty || recipe.difficulty || '';
  const type = recipe.Categories || recipe.categories || '';

  const ingredients = recipe.ingredients || recipe.Ingredients || [];
  const instructions = recipe.instructions || recipe.Instructions || [];

  let displayType = '';

if (Array.isArray(type)) {

  displayType = type.join(' | ');
} else if (typeof type === 'string' && type.trim() !== '') {

  displayType = type
    .split(',')                  
    .map(item => item.trim())    
    .join(' | ');               
}
  return (
    <div className="recipe-detail">
      <Link to="/" className="back-btn">← Back to Recipes</Link>

      <div className="recipe-hero">
        <img className="recipe-hero-img" src={imageUrl || 'https://via.placeholder.com/900x420?text=No+Image'} alt={title} />

        <div className="recipe-hero-meta">
          <div className="meta-badges">
            {displayType && <span className="badge">{displayType}</span>}
            {difficulty && <span className="badge">{difficulty}</span>}
          </div>

          <button className={`favorite-btn ${favorite ? 'active' : ''}`} onClick={toggleFavorite} aria-pressed={favorite}>
            {favorite ? '♥ Đã lưu' : '♡ Lưu yêu thích'}
          </button>
        </div>
      </div>

      <div className="recipe-body">
        <h2 className="recipe-title">{title}</h2>
        {description && <p className="recipe-description">{description}</p>}

        <div className="meta-info">
          {time && <p><strong>Thời gian:</strong> {time}</p>}
          {servings && <p><strong>Khẩu phần:</strong> {servings}</p>}
        </div>

        <hr className="section-divider" />

        <div className="ingredients-section">
          <h3>Ingredients</h3>
          <ul>
            {Array.isArray(ingredients) && ingredients.length > 0 ? (
              ingredients.map((item, i) => (
                <li key={i}>{item.Quantity || item.quantity || ''} {item.IngredientName || item.name || item.ingredientName || ''}</li>
              ))
            ) : (
              <li>No ingredients provided.</li>
            )}
          </ul>
        </div>

        <hr className="section-divider" />

        <div className="instructions-section">
          <h3>Instructions</h3>
          {Array.isArray(instructions) ? (
            <ol className="instructions-list">
              {instructions.map((step, i) => <li key={i}>{typeof step === 'string' ? step : step.text || step.Step || step.instruction}</li>)}
            </ol>
          ) : (
            <p>{instructions || 'No instructions provided.'}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeDetail;