import { AnalyticsService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import {
  createRefreshAction,
  paginatorBuilder,
} from '../../../lib/ReduxUtils/api-utils';

/* Actions */
export const RECEIVED_DEALS = {
  MAIN: 'HP.ANALYTICS.DEALS.RECEIVED_DATA',
};
export const RESET_DEALS = {
  MAIN: 'HP.ANALYTICS.DEALS.RESET_DATA',
};

/* Action Creators */
export const resetDeals = createAction(RESET_DEALS.MAIN);
export const receivedDeals = createAction(RECEIVED_DEALS.MAIN);

// DEALS
export const getDeals = () => async dispatch => {
  const deals = await dispatch(AnalyticsService.deals.index());
  /*
    We need to filter because the backend is passing us data with negative discount.
    TODO: Get them to fix the data that's passed to us.
  */
  return deals.results.filter(item => item.discount > 0);
};

export const refreshDealsTask = {
  reset: resetDeals,
  request: getDeals,
  receive: receivedDeals,
};

export const fetchDeals = createRefreshAction(refreshDealsTask);

export const createMainProductsPaginator = paginatorBuilder({
  ...refreshDealsTask,
});
