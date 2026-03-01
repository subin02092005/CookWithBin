CREATE DATABASE cook_with_bin;
USE cook_with_bin;

-- 1. USERS: To track who is cooking and who is posting
CREATE TABLE Users (
    UserID INT PRIMARY KEY AUTO_INCREMENT,
    Username VARCHAR(50) NOT NULL UNIQUE,
    Email VARCHAR(100) NOT NULL UNIQUE,
    PasswordHash VARCHAR(255) NOT NULL,
    Bio TEXT,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. INGREDIENTS: The master list to prevent duplicate or misspelled items
CREATE TABLE Ingredients (
    IngredientID INT PRIMARY KEY AUTO_INCREMENT,
    IngredientName VARCHAR(100) NOT NULL UNIQUE,
    IsAllergen BOOLEAN DEFAULT FALSE
);

-- 3. CATEGORIES: For filtering (e.g., Breakfast, Vegan, Quick Meals)
CREATE TABLE Categories (
    CategoryID INT PRIMARY KEY AUTO_INCREMENT,
    CategoryName VARCHAR(50) NOT NULL UNIQUE
);

-- 4. RECIPES: The core information for every dish
CREATE TABLE Recipes (
    RecipeID INT PRIMARY KEY AUTO_INCREMENT,
    AuthorID INT,
    Title VARCHAR(255) NOT NULL,
    Description TEXT,
    PrepTimeMinutes INT,
    CookTimeMinutes INT,
    Servings INT,
    Difficulty ENUM('Easy', 'Medium', 'Hard'),
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (AuthorID) REFERENCES Users(UserID) ON DELETE SET NULL
);

-- 5. RECIPE_DETAILS: The "Ingredients List" for a specific recipe
CREATE TABLE RecipeDetails (
    DetailID INT PRIMARY KEY AUTO_INCREMENT,
    RecipeID INT NOT NULL,
    IngredientID INT NOT NULL,
    Quantity DECIMAL(10,2),
    Unit VARCHAR(50), -- e.g., cups, grams, pinch
    Notes VARCHAR(255), -- e.g., "extra large", "room temperature"
    FOREIGN KEY (RecipeID) REFERENCES Recipes(RecipeID) ON DELETE CASCADE,
    FOREIGN KEY (IngredientID) REFERENCES Ingredients(IngredientID)
);

-- 6. INSTRUCTIONS: The step-by-step "How-To"
CREATE TABLE Instructions (
    InstructionID INT PRIMARY KEY AUTO_INCREMENT,
    RecipeID INT NOT NULL,
    StepNumber INT NOT NULL,
    InstructionText TEXT NOT NULL,
    FOREIGN KEY (RecipeID) REFERENCES Recipes(RecipeID) ON DELETE CASCADE
);

-- 7. CATEGORY_MAPPING: Connects Recipes to Categories (Many-to-Many)
CREATE TABLE RecipeCategoryMapping (
    RecipeID INT NOT NULL,
    CategoryID INT NOT NULL,
    PRIMARY KEY (RecipeID, CategoryID),
    FOREIGN KEY (RecipeID) REFERENCES Recipes(RecipeID) ON DELETE CASCADE,
    FOREIGN KEY (CategoryID) REFERENCES Categories(CategoryID) ON DELETE CASCADE
);

-- 8. REVIEWS: Feedback and ratings (1-5 stars)
CREATE TABLE Reviews (
    ReviewID INT PRIMARY KEY AUTO_INCREMENT,
    RecipeID INT NOT NULL,
    UserID INT NOT NULL,
    Rating INT CHECK (Rating >= 1 AND Rating <= 5),
    Comment TEXT,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (RecipeID) REFERENCES Recipes(RecipeID) ON DELETE CASCADE,
    FOREIGN KEY (UserID) REFERENCES Users(UserID)
);

-- 9. NUTRITION: The health stats for each recipe
CREATE TABLE Nutrition (
    RecipeID INT PRIMARY KEY,
    Calories INT,
    Fat_g DECIMAL(5,2),
    Protein_g DECIMAL(5,2),
    Carbs_g DECIMAL(5,2),
    FOREIGN KEY (RecipeID) REFERENCES Recipes(RecipeID) ON DELETE CASCADE
);


-- Insert Sample Users
INSERT INTO Users (Username, Email, PasswordHash, Bio) VALUES 
('ChefBin', 'bin@cookwithbin.com', 'hashed_password_123', 'Passionate about simple, tasty home cooking.'),
('SarahSmith', 'sarah@example.com', 'secure_pass_456', 'Mom of two looking for quick dinner ideas.'),
('HealthyEater', 'vegan_vibe@example.com', 'plant_power_789', 'Focusing on high-protein plant-based meals.');

-- Insert Master Ingredients
INSERT INTO Ingredients (IngredientName, IsAllergen) VALUES 
('Spaghetti', FALSE),
('Garlic', FALSE),
('Olive Oil', FALSE),
('Red Chili Flakes', FALSE),
('Chicken Breast', FALSE),
('Peanuts', TRUE),
('Soy Sauce', TRUE),
('Honey', FALSE),
('Milk', TRUE);

-- Insert Categories
INSERT INTO Categories (CategoryName) VALUES 
('Dinner'),
('Vegan'),
('Quick & Easy'),
('High Protein'),
('Italian');

-- Recipe 1: Aglio e Olio (created by ChefBin)
INSERT INTO Recipes (AuthorID, Title, Description, PrepTimeMinutes, CookTimeMinutes, Servings, Difficulty) 
VALUES (1, 'Classic Pasta Aglio e Olio', 'The most famous Italian pasta dish using only 4 ingredients.', 5, 10, 2, 'Easy');

-- Recipe 2: Honey Soy Chicken (created by SarahSmith)
INSERT INTO Recipes (AuthorID, Title, Description, PrepTimeMinutes, CookTimeMinutes, Servings, Difficulty) 
VALUES (2, 'Honey Soy Glazed Chicken', 'Sweet and savory chicken that kids love.', 15, 20, 4, 'Medium');

-- Ingredients for Aglio e Olio (RecipeID 1)
INSERT INTO RecipeDetails (RecipeID, IngredientID, Quantity, Unit, Notes) VALUES 
(1, 1, 200.00, 'grams', 'dry spaghetti'),
(1, 2, 4.00, 'cloves', 'thinly sliced'),
(1, 3, 0.25, 'cup', 'extra virgin'),
(1, 4, 1.00, 'teaspoon', 'adjust for heat');

-- Instructions for Aglio e Olio
INSERT INTO Instructions (RecipeID, StepNumber, InstructionText) VALUES 
(1, 1, 'Bring a large pot of salted water to a boil and cook spaghetti until al dente.'),
(1, 2, 'While pasta cooks, heat olive oil in a pan over medium heat.'),
(1, 3, 'Add garlic and chili flakes; sauté until garlic is golden but not brown.'),
(1, 4, 'Toss the pasta into the oil and add a splash of pasta water to create a sauce.');

-- Mapping Categories (Recipe 1 is Dinner, Quick, and Italian)
INSERT INTO RecipeCategoryMapping (RecipeID, CategoryID) VALUES 
(1, 1), (1, 3), (1, 5);

-- Nutrition for Recipe 1
INSERT INTO Nutrition (RecipeID, Calories, Fat_g, Protein_g, Carbs_g) 
VALUES (1, 450, 18.5, 12.0, 65.0);

-- Reviews for Recipe 1
INSERT INTO Reviews (RecipeID, UserID, Rating, Comment) VALUES 
(1, 2, 5, 'So simple and delicious! My go-to weeknight meal.'),
(1, 3, 4, 'Great recipe, but I added a bit more garlic.');