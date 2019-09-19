import { StaticService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import { createRefreshAction } from '../../../lib/ReduxUtils/api-utils';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';

/* Actions */
export const RECEIVED_FAQ = 'HP.STATIC.FAQ.RECEIVED_DATA';
export const RESET_FAQ = 'HP.STATIC.FAQ.RESET_DATA';
export const RECEIVED_SETTINGS = 'HP.STATIC.SETTINGS.RECEIVED_DATA';
export const RESET_SETTINGS = 'HP.STATIC.SETTINGS.RESET_DATA';
export const RECEIVED_SIZES = 'HP.STATIC.SIZES.RECEIVED_DATA';
export const RESET_SIZES = 'HP.STATIC.SIZES.RESET_DATA';
export const RECEIVED_FEES = 'HP.STATIC.FEES.RECEIVED_DATA';
export const RESET_FEES = 'HP.STATIC.FEES.RESET_DATA';
/* Action Creators */
export const resetFAQ = createAction(RESET_FAQ);
export const receivedFAQ = createAction(RECEIVED_FAQ);

export const resetFees = createAction(RESET_FEES);
export const receivedFees = createAction(RECEIVED_FEES);

export const resetSizes = createAction(RESET_SIZES);
export const receivedSizes = createAction(RECEIVED_SIZES);
export const resetSettings = createAction(RESET_SETTINGS);
export const receivedSettings = createAction(RECEIVED_SETTINGS);

/* Thunks */
export const requestFAQ = () => async dispatch => {
  const faq = await dispatch(StaticService.getFAQ());
  return { faq };
};

export const requestSizes = () => async dispatch => {
  const sizes = await dispatch(StaticService.getSizes());
  return { sizes };
};

export const requestSettings = () => async dispatch => {
  let settings = null;
  try {
    settings = await dispatch(StaticService.getSettings());
  } catch (e) {
    reportError(e);
  }
  return settings;
};

export const requestFees = () => async dispatch => {
  let fees = null;
  try {
    fees = await dispatch(StaticService.getFees());
  } catch (e) {
    reportError(e);
  }
  return fees;
};

/* Reset Tasks */
export const refreshFeesTask = {
  reset: resetFees,
  request: requestFees,
  receive: receivedFees,
};

export const refreshFAQTask = {
  reset: resetFAQ,
  request: requestFAQ,
  receive: receivedFAQ,
};

export const refreshSizesTask = {
  reset: resetSizes,
  request: requestSizes,
  receive: receivedSizes,
};

export const refreshSettingsTask = {
  reset: resetSettings,
  request: requestSettings,
  receive: receivedSettings,
};

export const refreshFAQ = createRefreshAction(refreshFAQTask);

// export const refreshSizes = createRefreshAction(refreshSizesTask);
