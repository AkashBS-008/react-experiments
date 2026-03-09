import React, { use, useEffect, useState } from "react";

// const KEY = "foodItems";

// function App() {
//   const [foods, setFoods] = useState([]);
//   const [foodName, setFoodName] = useState("");
//   const [category, setCategory] = useState("");
//   const [search, setSearch] = useState("");
//   const [editId, setEditId] = useState(null);
//   const [loaded, setLoaded] = useState(false);

//   // LOAD
//   useEffect(() => {
//     const saved = localStorage.getItem(KEY);
//     if (saved) {
//       setFoods(JSON.parse(saved));
//     }
//      setLoaded(true);
//   }, []);

//   // SAVE
//   useEffect(() => {
//     if (loaded) {
//       localStorage.setItem(KEY, JSON.stringify(foods));
//     }
//   }, [foods, loaded]);

//   const saveFood = () => {
//     if (!foodName || !category) {
//       alert("All fields required");
//       return;
//     }

//     if (editId !== null) {
//       setFoods(
//         foods.map(f =>
//           f.id === editId ? { ...f, foodName, category } : f
//         )
//       );
//       setEditId(null);
//     } else {
//       setFoods([
//         ...foods,
//         { id: Date.now(), foodName, category }
//       ]);
//     }

//     setFoodName("");
//     setCategory("");
//   };

//   const editFood = (food) => {
//     setEditId(food.id);
//     setFoodName(food.foodName);
//     setCategory(food.category);
//   };

//   const deleteFood = (id) => {
//     if (window.confirm("Delete this food item?")) {
//       setFoods(foods.filter(f => f.id !== id));
//     }
//   };

//   const filteredFoods = foods.filter(f =>
//     f.foodName.toLowerCase().includes(search.toLowerCase())
//   );
//   return (
//     <div style={{ padding: 20, maxWidth: 500 }}>
//       <h2>Food Court Manager</h2>

//       <input
//         placeholder="Food Name"
//         value={foodName}
//         onChange={e => setFoodName(e.target.value)}
//       />
//       <input
//         placeholder="Category"
//         value={category}
//         onChange={e => setCategory(e.target.value)}
//       />

//       <button onClick={saveFood}>
//         {editId ? "Update Food" : "Add Food"}
//       </button>

//       <input
//         placeholder="Search food"
//         onChange={e => setSearch(e.target.value)}
//       />

//       <ul>
//         {filteredFoods.map(food => (
//           <li key={food.id}>
//             {food.foodName} — {food.category}
//             <button onClick={() => editFood(food)}>Edit</button>
//             <button onClick={() => deleteFood(food.id)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//       {filteredFoods.length === 0 && <p>No food items found</p>}
//     </div>
//   );
// }

// export default App;
function App() {
  const inputref=use

}
export default App;