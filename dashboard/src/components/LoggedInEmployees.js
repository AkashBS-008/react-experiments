import React, { useContext } from 'react';
import { EmployeeContext } from '../context/EmployeeContext';
import EmployeeListItem from './EmployeeListItem';

function LoggedInEmployees({ allEmployees }) {
  const { state } = useContext(EmployeeContext);

  // Filter employees who are logged in
  const loggedInEmployeeList = allEmployees.filter((employee) =>
    state.loggedInEmployeeIds.includes(employee.id)
  );

  return (
    <div style={{ border: '1px solid green', padding: '15px', margin: '20px 0' }}>
      <h3>Logged In Employees ({loggedInEmployeeList.length})</h3>
      {loggedInEmployeeList.length === 0 ? (
        <p>No employees logged in yet</p>
      ) : (
        <ul>
          {loggedInEmployeeList.map((employee) => (
            <EmployeeListItem
              key={employee.id}
              employee={employee}
              isLoggedIn={true}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default LoggedInEmployees;
