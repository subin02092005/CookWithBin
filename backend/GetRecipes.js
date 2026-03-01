// A simple "Route" to get one recipe by ID
const express = require('express');
const cors = require('cors');
const db = require('./db'); // Nhập kết nối từ file db.js

const app = express();
app.use(cors());
app.use(express.json());


// Add this route to get ALL recipes
app.get('/api/recipes', async (req, res) => {
    try {
        // Fetch all recipes from the database
        const [recipes] = await db.query('SELECT * FROM Recipes');
        res.json(recipes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch recipes" });
    }
});

// Get a single recipe with ingredients, instructions and categories
app.get('/api/recipes/:id', async (req, res) => {
    const { id } = req.params;
    try {
        // Fetch main recipe row
        const [recipes] = await db.query('SELECT * FROM Recipes WHERE RecipeID = ?', [id]);
        if (!recipes || recipes.length === 0) return res.status(404).json({ error: 'Recipe not found' });
        const recipe = recipes[0];

        // Ingredients: join RecipeDetails -> Ingredients
        const [details] = await db.query(
            `SELECT rd.Quantity, rd.Unit, rd.Notes, i.IngredientName
             FROM RecipeDetails rd
             JOIN Ingredients i ON rd.IngredientID = i.IngredientID
             WHERE rd.RecipeID = ?`,
            [id]
        );

        // Instructions ordered by StepNumber
        const [instructionsRows] = await db.query(
            `SELECT StepNumber, InstructionText FROM Instructions WHERE RecipeID = ? ORDER BY StepNumber ASC`,
            [id]
        );

        // Categories (many-to-many)
        const [categories] = await db.query(
            `SELECT c.CategoryName FROM RecipeCategoryMapping m JOIN Categories c ON m.CategoryID = c.CategoryID WHERE m.RecipeID = ?`,
            [id]
        );

        // Build response shape expected by frontend
        const response = {
            RecipeID: recipe.RecipeID,
            Title: recipe.Title,
            Description: recipe.Description,
            PrepTimeMinutes: recipe.PrepTimeMinutes,
            CookTimeMinutes: recipe.CookTimeMinutes,
            Time: (recipe.PrepTimeMinutes || 0) + (recipe.CookTimeMinutes || 0),
            Servings: recipe.Servings,
            Difficulty: recipe.Difficulty,
            Categories: categories.map(c => c.CategoryName),
            ingredients: details.map(d => ({ Quantity: d.Quantity, Unit: d.Unit, IngredientName: d.IngredientName, Notes: d.Notes })),
            instructions: instructionsRows.map(r => r.InstructionText)
        };

        res.json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch recipe details' });
    }
});

app.listen(5000, () => {
    console.log("Backend đang chạy tại http://localhost:5000");
});