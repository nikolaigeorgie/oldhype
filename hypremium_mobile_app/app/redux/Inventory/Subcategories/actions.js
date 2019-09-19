import { InventoryService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import { createRefreshAction } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
export const RECEIVED_SUBCATEGORIES =
  'HP.INVENTORY.SUBCATEGORIES.RECEIVED_DATA';
export const RESET_SUBCATEGORIES = 'HP.INVENTORY.SUBCATEGORIES.RESET_DATA';

/* Action Creators */
export const resetSubcategories = createAction(RESET_SUBCATEGORIES);
export const receivedSubcategories = createAction(RECEIVED_SUBCATEGORIES);

/* Thunks */
export const indexSubcategories = () => async dispatch => {
  const subcategories = await dispatch(InventoryService.subcategories.index());
  return subcategories;
};

export const refreshSubcategoriesTask = {
  reset: resetSubcategories,
  request: indexSubcategories,
  receive: receivedSubcategories,
};

export const refreshSubcategories = createRefreshAction(
  refreshSubcategoriesTask,
);
