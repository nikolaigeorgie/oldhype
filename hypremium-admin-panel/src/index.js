// React
import React from 'react';
import ReactDOM from 'react-dom';

// Amplify
import Amplify from 'aws-amplify';
import AWSConfig from './config/aws-config.js';

// React Router
import { BrowserRouter as Router } from 'react-router-dom';

// Redux
import { Provider } from 'react-redux';
import { createStore, applyMiddleware } from 'redux';
import { persistStore } from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';
import rootReducer from './services/rootReducer.js';
import rootMiddleware from './services/rootMiddleware.js';
import { composeWithDevTools } from 'redux-devtools-extension';
// Components
import HypremiumAP from './HypremiumAP';
import './index.css';

// Misc
import registerServiceWorker from './registerServiceWorker.js';
import './gapi.js';

Amplify.configure(AWSConfig);

const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(...rootMiddleware)));
const persistor = persistStore(store);

const app = (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <Router>
        <HypremiumAP />
      </Router>
    </PersistGate>
  </Provider>
);

ReactDOM.render(
  app,
  document.getElementById('root')
);

registerServiceWorker();
