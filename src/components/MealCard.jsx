function MealCard({ meal }) {
  return (
    <div className="card">
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="meal-img"
      />

      <div className="card-body">
        <h3>{meal.strMeal}</h3>
        <p>Category: {meal.strCategory}</p>
        <p>Area: {meal.strArea}</p>
      </div>
    </div>
  );
}

export default MealCard;