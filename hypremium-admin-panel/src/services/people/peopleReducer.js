import { combineReducers } from 'redux';

import sellers from './sellers/reducer.js';
import sellerProfile from './sellerProfile/reducer.js';
import users from './users/reducer.js';
import userProfile from './userProfile/reducer.js';

export const apiName = 'user-service';

const people = combineReducers({
  sellers,
  sellerProfile,
  users,
  userProfile,
});

export default people;
