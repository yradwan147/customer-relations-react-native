import { combineReducers } from '@reduxjs/toolkit';
import customersReducer from '../features/customers/reducers';

const rootReducer = combineReducers({
  customers: customersReducer,
});

export default rootReducer;
