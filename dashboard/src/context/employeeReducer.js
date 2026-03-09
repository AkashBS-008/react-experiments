// Action types
const LOGIN_EMPLOYEE = 'LOGIN_EMPLOYEE';
const LOGOUT_EMPLOYEE = 'LOGOUT_EMPLOYEE';
const LOAD_EMPLOYEES = 'LOAD_EMPLOYEES';

// Initial state
export const initialState = {
  allEmployees: [],
  loggedInEmployeeIds: [],
};

// Reducer function
export function employeeReducer(state, action) {
  switch (action.type) {
    case LOGIN_EMPLOYEE:
      return {
        ...state,
        loggedInEmployeeIds: [...state.loggedInEmployeeIds, action.payload],
      };

    case LOGOUT_EMPLOYEE:
      return {
        ...state,
        loggedInEmployeeIds: state.loggedInEmployeeIds.filter(
          (id) => id !== action.payload
        ),
      };

    case LOAD_EMPLOYEES:
      return {
        ...state,
        allEmployees: action.payload,
      };

    default:
      return state;
  }
}

export const ACTIONS = {
  LOGIN_EMPLOYEE,
  LOGOUT_EMPLOYEE,
  LOAD_EMPLOYEES,
};
