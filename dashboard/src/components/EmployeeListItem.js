import React, { useContext } from 'react';
import { EmployeeContext } from '../context/EmployeeContext';
import { ACTIONS } from '../context/employeeReducer';

function EmployeeListItem({ employee, isLoggedIn }) {
  const { dispatch } = useContext(EmployeeContext);

  const handleToggleLogin = () => {
    if (isLoggedIn) {
      dispatch({
        type: ACTIONS.LOGOUT_EMPLOYEE,
        payload: employee.id,
      });
    } else {
      dispatch({
        type: ACTIONS.LOGIN_EMPLOYEE,
        payload: employee.id,
      });
    }
  };

  return (
    <li style={{ margin: '10px 0', padding: '10px', backgroundColor: '#f5f5f5' }}>
      <div>
        <strong>{employee.name}</strong> - {employee.email}
      </div>
      <div>
        Department: {employee.department} | Company: {employee.company}
      </div>
      <div>
        Status: <span style={{ color: isLoggedIn ? 'green' : 'red' }}>
          {isLoggedIn ? ' Logged In' : ' Not Logged In'}
        </span>
      </div>
      <button onClick={handleToggleLogin} style={{ marginTop: '8px' }}>
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>
    </li>
  );
}

export default EmployeeListItem;
