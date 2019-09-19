export const GET_INBOUND_ORDER_TOTAL = 'GET_INBOUND_ORDER_TOTAL';
export const GET_INBOUND_ORDER_TOTAL_SUCCESS = 'GET_INBOUND_ORDER_TOTAL_SUCCESS';

export const getInboundOrderTotal = () => ({
  type: GET_INBOUND_ORDER_TOTAL,
});

export const getInboundOrderTotalSuccess = (total) => ({
  type: GET_INBOUND_ORDER_TOTAL_SUCCESS,
  total,
});