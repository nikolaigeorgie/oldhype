import React from 'react';
import ReactDOM from 'react-dom';
import HypremiumAP from './HypremiumAP.js';

it('renders without crashing', () => {
  const div = document.createElement('div');
  ReactDOM.render(<HypremiumAP />, div);
  ReactDOM.unmountComponentAtNode(div);
});
