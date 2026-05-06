
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    const fetchMeals = async () => {
      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/meals"
      );
      const data = await res.json();

      const mealsData =
        data?.data?.data ||
        data?.data?.meals ||
        data?.data ||
        [];

      setMeals(Array.isArray(mealsData) ? mealsData : []);
    };

    fetchMeals();
  }, []);

  return (
    <div className="app">
      <h1>🍽️ Meals Explorer</h1>

      <div className="grid">
        {meals.map((meal, i) => (
          <div className="card" key={meal.idMeal || i}>
            <img
              className="img"
              src={meal.strMealThumb}
              alt={meal.strMeal}
            />

            <div className="content">
              <h3>{meal.strMeal}</h3>
              <p>🍽️ {meal.strCategory}</p>
              <p>🌍 {meal.strArea}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;