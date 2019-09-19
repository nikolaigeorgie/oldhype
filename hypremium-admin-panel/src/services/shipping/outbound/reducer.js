import { GET_OUTBOUND_SHIPMENTS_SUCCESS, GET_OUTBOUND_SHIPMENTS} from './actions.js';

const validOutbound = new Set(['warehouse_rejected', 'warehouse_accepted', 'warehouse_shipped_to_seller', 'package_lost_to_seller', 'warehouse_shipped_to_customer', 'package_lost_to_customer']);

const outbound = (state = null, action) => {
  switch(action.type) {

  case GET_OUTBOUND_SHIPMENTS_SUCCESS:
    return action.shipments.filter(shipment => validOutbound.has(shipment.order.state));

  case GET_OUTBOUND_SHIPMENTS:
    return null;

  default:
    return state;
  }
};

export default outbound;
