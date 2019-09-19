import { combineReducers } from 'redux';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

/* Reducers */
import contractsReducer from './Contracts/reducer';
import snippetsReducer from './Snippets/reducer';

const staticReducer = combineReducers({
  contracts: contractsReducer,
  snippets: snippetsReducer,
});

export default persistReducer({ key: 'static', storage }, staticReducer);
