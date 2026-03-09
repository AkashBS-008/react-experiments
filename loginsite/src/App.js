import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Home from './components/Home';
import ProtectedRoute from './components/ProtectedRoute';
import { useState } from 'react'; 
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
  
 
}
//  function App() {
//   const [emp, setEmp] = useState([]);
//   const [name, setName] = useState('');

//   const addEmp = () => {
//     if (name.trim() === "") {
//       return;
//     }
//     setEmp([...emp, name]);
//     setName('');
//   };

//   const deleteEmp = (index) => {
//     const newlist = emp.filter((_, i) => i !== index);
//     setEmp(newlist);
//   };

//   return (
//     <div style={{ padding: '20px' }}>
//       <h1>Employee List</h1>
//       <input 
//         type="text" 
//         value={name} 
//         onChange={(e) => setName(e.target.value)} 
//         placeholder="Enter employee name"
//       />
//       <button onClick={addEmp}>Add</button>

     
//       <ul>
//         {emp.map((employee, index) => (
//           <li key={index} style={{ marginTop: '10px' }}>
//             {employee} 
           
//             <button 
//               onClick={() => deleteEmp(index)} 
            
//             >
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

export default App;
