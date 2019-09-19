import { GET_INBOUND_SHIPMENTS_SUCCESS, GET_INBOUND_SHIPMENTS} from './actions.js';

const validInbound = new Set(['seller_accepted', 'seller_shipped_to_warehouse', 'package_lost_to_warehouse']);

const inbound = (state = null, action) => {
  switch(action.type) {

  case GET_INBOUND_SHIPMENTS_SUCCESS:
    return action.shipments.filter(shipment => validInbound.has(shipment.order.state));

  case GET_INBOUND_SHIPMENTS:
    return null;

  default:
    return state;
  }
};

export default inbound;
