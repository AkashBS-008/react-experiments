import React, { createContext, useReducer } from 'react';
import { employeeReducer, initialState } from './employeeReducer';

// Create context
export const EmployeeContext = createContext();

export function EmployeeProvider({ children }) {
  const [state, dispatch] = useReducer(employeeReducer, initialState);

  return (
    <EmployeeContext.Provider value={{ state, dispatch }}>
      {children}
    </EmployeeContext.Provider>
  );
}
