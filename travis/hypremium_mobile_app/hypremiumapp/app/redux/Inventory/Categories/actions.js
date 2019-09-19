import { InventoryService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import { createRefreshAction } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
export const RECEIVED_CATEGORIES = 'HP.INVENTORY.CATEGORIES.RECEIVED_DATA';
export const RESET_CATEGORIES = 'HP.INVENTORY.CATEGORIES.RESET_DATA';

/* Action Creators */
export const resetCategories = createAction(RESET_CATEGORIES);
export const receivedCategories = createAction(RECEIVED_CATEGORIES);

/* Thunks */
export const indexCategories = () => async dispatch => {
  const categories = await dispatch(InventoryService.categories.index());
  return categories;
};

export const refreshCategoriesTask = {
  reset: resetCategories,
  request: indexCategories,
  receive: receivedCategories,
};

export const refreshCategories = createRefreshAction(refreshCategoriesTask);
