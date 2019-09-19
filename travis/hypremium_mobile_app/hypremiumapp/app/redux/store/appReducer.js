import { combineReducers } from 'redux';

import coreReducer from '../Core/reducer';
import errorsReducer from '../Errors/reducer';
import userReducer from '../User/reducer';
import inventoryReducer from '../Inventory/reducer';
import shippingReducer from '../Shipping/reducer';
import staticReducer from '../Static/reducer';
import stylesReducer from '../Styles/reducer';
import analyticsReducer from '../Analytics/reducer';

export default combineReducers({
  core: coreReducer,
  errors: errorsReducer,
  user: userReducer,
  inventory: inventoryReducer,
  shipping: shippingReducer,
  static: staticReducer,
  styles: stylesReducer,
  analytics: analyticsReducer,
});
