import { createStore } from 'redux';
import { Provider } from 'react-redux';

// Define initial state
const initialState = {
  user: null,
  notifications: [],
  results: [],
};

// Define action types
const SET_USER = 'SET_USER';
const ADD_NOTIFICATION = 'ADD_NOTIFICATION';
const SET_RESULTS = 'SET_RESULTS';

// Define action creators
export const setUser = (user) => ({
  type: SET_USER,
  payload: user,
});

export const addNotification = (notification) => ({
  type: ADD_NOTIFICATION,
  payload: notification,
});

export const setResults = (results) => ({
  type: SET_RESULTS,
  payload: results,
});

// Define reducer
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_USER:
      return { ...state, user: action.payload };
    case ADD_NOTIFICATION:
      return { ...state, notifications: [...state.notifications, action.payload] };
    case SET_RESULTS:
      return { ...state, results: action.payload };
    default:
      return state;
  }
};

// Create store
const store = createStore(reducer);

// Export store and provider
export { store, Provider };