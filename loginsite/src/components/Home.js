import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/AuthService';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const user = AuthService.getUser();

  const handleLogout = () => {
    AuthService.logout();
    navigate('/');
  };

  return (
    <div className="container">
      <div className="navbar">
        <h1>Welcome App</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <div className="content">
        <h2>Welcome, {user?.name}!</h2>
        <p>Email: {user?.email}</p>
        <p>You are successfully logged in.</p>
      </div>
    </div>
  );
}

export default Home;
