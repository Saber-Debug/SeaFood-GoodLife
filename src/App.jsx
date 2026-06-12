import React from 'react';
import './App.css';
import foods from './data/foods';
import FoodCard from './components/FoodCard';

function App() {
  return (
    <div className="container">
      <h1 className="title">🌊 SeaFood GoodLife 🌊</h1>
      <p className="subtitle">✨ รวมเมนูอาหารทะเลจานโปรดของคุณ 🍽️ ✨</p>
      
      <div className="food-list">
        {foods.map((food) => (
          <FoodCard 
            key={food.id}
            name={food.name}
            type={food.type}
            price={food.price}
            image={food.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;