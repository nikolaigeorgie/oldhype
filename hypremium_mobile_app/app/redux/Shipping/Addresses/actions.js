import { ShippingService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import { createRefreshAction } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
export const RECEIVED_ADDRESSES = 'HP.SHIPPING.ADDRESSES.RECEIVED_DATA';
export const RESET_ADDRESSES = 'HP.SHIPPING.ADDRESSES.RESET_DATA';
export const DELETE_ADDRESS = 'HP.SHIPPING.ADDRESSES.DELETE_ADDRESS';

/* Action Creators */
export const resetAddresses = createAction(RESET_ADDRESSES);
export const receivedAddresses = createAction(RECEIVED_ADDRESSES);

/* Thunks */
export const getUserAddresses = id => async dispatch => {
  const addresses = await dispatch(ShippingService.addresses.getByUser({ id }));
  return addresses;
};

export const postAddress = body => async dispatch => {
  const addresses = await dispatch(ShippingService.addresses.post(body));
  return addresses;
};

export const updateAddress = body => async dispatch => {
  const addresses = await dispatch(ShippingService.addresses.put(body));
  return addresses;
};

export const deleteAddress = (id, addresses) => async dispatch => {
  const address = await dispatch(
    ShippingService.addresses.put({ id, user_id: '' }),
  );
  const payload = addresses.filter(item => item.id !== address.id);
  return dispatch({ type: DELETE_ADDRESS, payload });
};

export const refreshAddresses = createRefreshAction({
  reset: resetAddresses,
  request: getUserAddresses,
  receive: receivedAddresses,
});
