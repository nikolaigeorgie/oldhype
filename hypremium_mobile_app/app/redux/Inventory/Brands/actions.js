import { InventoryService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import { createRefreshAction } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
export const RECEIVED_BRANDS = 'HP.INVENTORY.BRANDS.RECEIVED_DATA';
export const RESET_BRANDS = 'HP.INVENTORY.BRANDS.RESET_DATA';

/* Action Creators */
export const resetBrands = createAction(RESET_BRANDS);
export const receivedBrands = createAction(RECEIVED_BRANDS);

/* Thunks */
export const indexBrands = () => async dispatch => {
  const brands = await dispatch(InventoryService.brands.index());
  return brands;
};

export const refreshBrandsTask = {
  reset: resetBrands,
  request: indexBrands,
  receive: receivedBrands,
};

export const refreshBrands = createRefreshAction(refreshBrandsTask);
