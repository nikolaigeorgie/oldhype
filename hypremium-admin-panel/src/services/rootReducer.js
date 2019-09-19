import { combineReducers } from 'redux';

import inventory from './inventory/inventoryReducer.js';
import shipping from './shipping/shippingReducer.js';
import ui from './ui/uiReducer.js';
import people from './people/peopleReducer.js';
import analytics from './analytics/analyticsReducer.js';

const root = combineReducers({
  inventory,
  shipping,
  ui,
  people,
  analytics,
});

export default root;
