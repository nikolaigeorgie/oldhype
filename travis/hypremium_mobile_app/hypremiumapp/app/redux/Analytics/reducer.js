import { combineReducers } from 'redux';

/* Reducers */
import dealsReducer from './Deals/reducer';

export default combineReducers({
  deals: dealsReducer,
});
