import { AnalyticsService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import {
  createRefreshAction,
  newPaginatorBuilder,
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
export const getBestDeals = () => async dispatch => {
  const deals = await dispatch(AnalyticsService.deals.index());
  return deals;
};

export const getBestDealsRaw = params => async dispatch => {
  const deals = await dispatch(AnalyticsService.deals.index(params));
  return deals;
};

export const refreshBestDealsTask = {
  reset: resetDeals,
  request: getBestDeals,
  receive: receivedDeals,
};

export const refreshBestDeals = createRefreshAction(refreshBestDealsTask);

export const createBestDealsPaginator = newPaginatorBuilder({
  ...refreshBestDealsTask,
  request: getBestDealsRaw,
});
