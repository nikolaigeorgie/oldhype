export const GET_OUTBOUND_SHIPMENTS = 'GET_OUTBOUND_SHIPMENTS';
export const GET_OUTBOUND_SHIPMENTS_SUCCESS = 'GET_OUTBOUND_SHIPMENTS_SUCCESS';


export const getOutboundShipmentsSuccess = (shipments) => ({
  type: GET_OUTBOUND_SHIPMENTS_SUCCESS,
  shipments,
});

export const getOutboundShipments = () => ({
  type: GET_OUTBOUND_SHIPMENTS,
});