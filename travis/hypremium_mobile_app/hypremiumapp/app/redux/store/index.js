import { createStore, applyMiddleware } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import thunk from 'redux-thunk';
import logger from 'redux-logger';
import { middlewareAPI } from 'hypremium-sdk';
import { composeWithDevTools } from 'redux-devtools-extension';
import { NativeModules } from 'react-native';
import rootReducer from '../Root/reducer';
import { startApp } from '../Core/actions';

const {
  RNConfig: { buildEnvironment },
} = NativeModules;

const postRehydrate = store => () => {
  store.dispatch(startApp());
};

const persistConfig = {
  storage,
  key: 'redux-persist',
  blacklist: ['styles', 'errors', 'inventory', 'analytics'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export default function configureStore(initialState = {}) {
  let Middleware = composeWithDevTools(applyMiddleware(middlewareAPI, thunk));

  if (buildEnvironment !== 'development' && buildEnvironment !== 'staging') {
    Middleware = applyMiddleware(middlewareAPI, thunk);
  }

  const store = createStore(persistedReducer, initialState, Middleware);
  persistStore(store, null, postRehydrate(store));

  return store;
}
