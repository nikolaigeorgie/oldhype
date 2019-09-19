import { createStore, applyMiddleware } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import { composeWithDevTools } from 'redux-devtools-extension';
import storage from 'redux-persist/lib/storage';
import thunk from 'redux-thunk';
import logger from 'redux-logger';
import { middlewareAPI } from 'hypremium-sdk';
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
  whitelist: ['static', 'network'],
  blacklist: [
    'styles',
    'errors',
    'shipping',
    'inventory',
    'analytics',
    'user',
    'notifications',
  ],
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
