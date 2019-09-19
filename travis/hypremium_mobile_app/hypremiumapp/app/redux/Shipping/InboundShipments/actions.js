import { ShippingService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import { createRefreshAction } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
export const RECEIVED_INBOUND_SHIPMENTS =
  'HP.SHIPPING.INBOUND_SHIPMENTS.RECEIVED_DATA';
export const RESET_INBOUND_SHIPMENTS =
  'HP.SHIPPING.INBOUND_SHIPMENTS.RESET_DATA';

/* Action Creators */
export const resetInboundShipments = createAction(RESET_INBOUND_SHIPMENTS);
export const receivedInboundShipments = createAction(
  RECEIVED_INBOUND_SHIPMENTS,
);

/* Thunks */
export const indexInboundShipments = () => async dispatch => {
  const inboundShipments = await dispatch(
    ShippingService.inboundShipments.index(),
  );
  return inboundShipments;
};

export const createNewInboundShipment = body => async dispatch => {
  const inboundShipment = await dispatch(
    ShippingService.inboundShipments.post(body),
  );
  return inboundShipment;
};

export const refreshInboundShipments = createRefreshAction({
  reset: resetInboundShipments,
  request: indexInboundShipments,
  receive: receivedInboundShipments,
});
