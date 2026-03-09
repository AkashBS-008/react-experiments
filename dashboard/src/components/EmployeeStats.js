import React, { useContext, useMemo } from 'react';
import { EmployeeContext } from '../context/EmployeeContext';

function EmployeeStats({ totalEmployees, loggedInCount }) {
  const loggedInPercentage = useMemo(() => {
    if (totalEmployees === 0) return 0;
    return Math.round((loggedInCount / totalEmployees) * 100);
  }, [loggedInCount, totalEmployees]);

  const notLoggedInCount = useMemo(() => {
    return totalEmployees - loggedInCount;
  }, [totalEmployees, loggedInCount]);

  return (
    <div >
      <h2>Employee Status Overview</h2>
      
      <div >
        <div>
          <h3>Total Employees: {totalEmployees}</h3>
        </div>
        <div>
          <h3>Logged In: {loggedInCount}</h3>
        </div>
        <div>
          <h3>Not Logged In: {notLoggedInCount}</h3>
        </div>
        <div>
          <h3>Logged In Percentage: {loggedInPercentage}%</h3>
        </div>
      </div>
    </div>
  );
}

export default EmployeeStats;
