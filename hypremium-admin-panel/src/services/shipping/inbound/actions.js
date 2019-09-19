export const GET_INBOUND_SHIPMENTS = 'GET_INBOUND_SHIPMENTS';
export const GET_INBOUND_SHIPMENTS_SUCCESS = 'GET_INBOUND_SHIPMENTS_SUCCESS';


export const getInboundShipmentsSuccess = (shipments) => ({
  type: GET_INBOUND_SHIPMENTS_SUCCESS,
  shipments,
});

export const getInboundShipments = () => ({
  type: GET_INBOUND_SHIPMENTS,
});