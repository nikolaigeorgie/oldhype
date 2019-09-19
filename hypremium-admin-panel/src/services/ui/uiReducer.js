import { combineReducers } from 'redux';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import loading from './loading/reducer.js';
import sidebar from './sidebar/reducer.js';
import tableSize from './tablesize/reducer.js';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['sidebar', 'tableSize'],
};

const ui = combineReducers({
  loading,
  sidebar,
  tableSize,
});

export default persistReducer(persistConfig, ui);
