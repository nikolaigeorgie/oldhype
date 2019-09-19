import { GET_INBOUND_ORDER_TOTAL_SUCCESS } from './actions.js';

const inboundOrderTotal = (state = null, action) => {
  switch (action.type) {

  case GET_INBOUND_ORDER_TOTAL_SUCCESS:
    return action.total;

  default:
    return state;
  }
};

export default inboundOrderTotal;
