import React, { useState, useEffect } from 'react';
import RecipeCard from './RecipeCard';

function RecipeList() {
  
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');


  useEffect(() => {
    fetch('http://localhost:5000/api/recipes')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setRecipes(data); 
        setLoading(false); 
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []); 

 
  if (loading) return <div style={{textAlign: 'center', padding: '2rem'}}>Loading recipes...</div>;
  if (error) return <div style={{textAlign: 'center', color: 'red'}}>Error: {error}</div>;

 
  const filteredRecipes = recipes.filter((recipe) =>
    (recipe.Title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (recipe.Description || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

 
  return (
    <section className="recipe-list-section">
      <h2>Latest Recipes</h2>
      
     
      <div className="search-bar-container">
        <input
          type="text"
          className="search-bar"
          placeholder="Search recipes by name or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      {filteredRecipes.length === 0 ? (
        <p>{searchQuery ? 'No recipes found matching your search.' : 'No recipes found. Add some to your database!'}</p>
      ) : (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
           
            <RecipeCard key={recipe.RecipeID || recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </section>
  );
}

export default RecipeList;