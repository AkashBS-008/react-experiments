import React, { useContext, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { EmployeeContext } from '../context/EmployeeContext';
import { ACTIONS } from '../context/employeeReducer';
import employees from '../data/employees';
import EmployeeStats from './EmployeeStats';
import LoggedInEmployees from './LoggedInEmployees';
import NotLoggedInEmployees from './NotLoggedInEmployees';

function Dashboard({ currentUser }) {
  const { state, dispatch } = useContext(EmployeeContext);
  const navigate = useNavigate();
  const dashboardLoadedRef = useRef(false);

  useEffect(() => {
    if (!dashboardLoadedRef.current) {
      
      dispatch({
        type: ACTIONS.LOAD_EMPLOYEES,
        payload: employees,
      });
      dashboardLoadedRef.current = true;

      // Auto-login current user
      if (currentUser && !state.loggedInEmployeeIds.includes(currentUser.id)) {
        dispatch({
          type: ACTIONS.LOGIN_EMPLOYEE,
          payload: currentUser.id,
        });
      }
    }
  }, []);

  const handleLogout = () => {
    if (currentUser) {
      dispatch({
        type: ACTIONS.LOGOUT_EMPLOYEE,
        payload: currentUser.id,
      });
    }
    navigate('/');
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Employee Dashboard</h1>
        <div>
          {currentUser && <p>Welcome, {currentUser.name}!</p>}
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <EmployeeStats
        totalEmployees={state.allEmployees.length}
        loggedInCount={state.loggedInEmployeeIds.length}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <LoggedInEmployees allEmployees={state.allEmployees} />
        <NotLoggedInEmployees allEmployees={state.allEmployees} />
      </div>
    </div>
  );
}

export default Dashboard;
