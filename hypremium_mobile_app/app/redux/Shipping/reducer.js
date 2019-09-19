import { combineReducers } from 'redux';

/* Reducers */
import addressesReducer from './Addresses/reducer';
import inboundShipmentsReducer from './InboundShipments/reducer';
import ordersReducer from './Orders/reducer';
import outboundShipmentsReducer from './OutboundShipments/reducer';

export default combineReducers({
  addresses: addressesReducer,
  inboundShipments: inboundShipmentsReducer,
  orders: ordersReducer,
  outboundShipments: outboundShipmentsReducer,
});
