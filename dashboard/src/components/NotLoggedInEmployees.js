import React, { useContext } from 'react';
import { EmployeeContext } from '../context/EmployeeContext';
import EmployeeListItem from './EmployeeListItem';

function NotLoggedInEmployees({ allEmployees }) {
  const { state } = useContext(EmployeeContext);

  // Filter employees who are NOT logged in
  const notLoggedInEmployeeList = allEmployees.filter(
    (employee) => !state.loggedInEmployeeIds.includes(employee.id)
  );

  return (
    <div style={{ border: '1px solid red', padding: '15px', margin: '20px 0' }}>
      <h3>Not Logged In Employees ({notLoggedInEmployeeList.length})</h3>
      {notLoggedInEmployeeList.length === 0 ? (
        <p>All employees are logged in</p>
      ) : (
        <ul>
          {notLoggedInEmployeeList.map((employee) => (
            <EmployeeListItem
              key={employee.id}
              employee={employee}
              isLoggedIn={false}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default NotLoggedInEmployees;
