import { ShippingService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import { createRefreshAction } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
export const RECEIVED_OUTBOUND_SHIPMENTS =
  'HP.SHIPPING.OUTBOUND_SHIPMENTS.RECEIVED_DATA';
export const RESET_OUTBOUND_SHIPMENTS =
  'HP.SHIPPING.OUTBOUND_SHIPMENTS.RESET_DATA';

/* Action Creators */
export const resetOutboundShipments = createAction(RESET_OUTBOUND_SHIPMENTS);
export const receivedOutboundShipments = createAction(
  RECEIVED_OUTBOUND_SHIPMENTS,
);

/* Thunks */
export const indexOutboundShipments = () => async dispatch => {
  const outboundShipments = await dispatch(
    ShippingService.outboundShipments.index(),
  );
  return outboundShipments;
};

export const createNewOutboundShipment = body => async dispatch => {
  const outboundShipment = await dispatch(
    ShippingService.outboundShipments.post(body),
  );
  return outboundShipment;
};

export const refreshOutboundShipments = createRefreshAction({
  reset: resetOutboundShipments,
  request: indexOutboundShipments,
  receive: receivedOutboundShipments,
});
