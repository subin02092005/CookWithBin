import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import RecipeList from './components/RecipeList.jsx';
import RecipeDetail from './components/RecipeDetail.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <Routes>
            {/* The Home Page */}
            <Route path="/" element={
              <>
                <div className="hero-section">
                  <h2>Welcome to CookWithBin!</h2>
                  <p>Discover easy, delicious recipes for every occasion.</p>
                </div>
              
                <RecipeList />
              </>
            } />
            
            {/* The Recipe Detail Page */}
            <Route path="/recipe/:id" element={<RecipeDetail />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>&copy; {new Date().getFullYear()} CookWithBin. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;