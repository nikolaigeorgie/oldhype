import { StaticService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import { createRefreshAction } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
export const RECEIVED_FAQ = 'HP.STATIC.FAQ.RECEIVED_DATA';
export const RESET_FAQ = 'HP.STATIC.FAQ.RESET_DATA';

/* Action Creators */
export const resetFAQ = createAction(RESET_FAQ);
export const receivedFAQ = createAction(RECEIVED_FAQ);

/* Thunks */
export const requestFAQ = () => async dispatch => {
  const faq = await dispatch(StaticService.getFAQ());
  return { faq };
};

export const refreshFAQTask = {
  reset: resetFAQ,
  request: requestFAQ,
  receive: receivedFAQ,
};

export const refreshFAQ = createRefreshAction(refreshFAQTask);

/* FETCH SIZES */

export const RECEIVED_SIZES = 'HP.STATIC.SIZES.RECEIVED_DATA';
export const RESET_SIZES = 'HP.STATIC.SIZES.RESET_DATA';

/* Action Creators */
export const resetSizes = createAction(RESET_SIZES);
export const receivedSizes = createAction(RECEIVED_SIZES);

/* Thunks */
export const requestSizes = () => async dispatch => {
  const sizes = await dispatch(StaticService.getSizes());
  return { sizes };
};

export const refreshSizesTask = {
  reset: resetSizes,
  request: requestSizes,
  receive: receivedSizes,
};

export const refreshSizes = createRefreshAction(refreshSizesTask);
