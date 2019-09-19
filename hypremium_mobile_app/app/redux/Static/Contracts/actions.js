import { StaticService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import { createRefreshAction } from '../../../lib/ReduxUtils/api-utils';

/* PRIVACY POLICY */

/* Actions */
export const RECEIVED_TERMS_OF_SERVICE =
  'HP.STATIC.TERMS_OF_SERVICE.RECEIVED_DATA';
export const RESET_TERMS_OF_SERVICE = 'HP.STATIC.TERMS_OF_SERVICE.RESET_DATA';

/* Action Creators */
export const resetTermsOfService = createAction(RESET_TERMS_OF_SERVICE);
export const receivedTermsOfService = createAction(RECEIVED_TERMS_OF_SERVICE);

/* Thunks */
export const requestTermsOfService = () => async dispatch => {
  const termsOfService = await dispatch(StaticService.getTermsOfService());
  return { termsOfService };
};

export const refreshTermsOfServiceTask = {
  reset: resetTermsOfService,
  request: requestTermsOfService,
  receive: receivedTermsOfService,
};

export const refreshTermsOfService = createRefreshAction(
  refreshTermsOfServiceTask,
);

/* PRIVACY POLICY */

export const RECEIVED_PRIVACY_POLICY = 'HP.STATIC.PRIVACY_POLICY.RECEIVED_DATA';
export const RESET_PRIVACY_POLICY = 'HP.STATIC.PRIVACY_POLICY.RESET_DATA';

export const resetPrivacyPolicy = createAction(RESET_PRIVACY_POLICY);
export const receivedPrivacyPolicy = createAction(RECEIVED_PRIVACY_POLICY);

export const requestPrivacyPolicy = () => async dispatch => {
  const privacyPolicy = await dispatch(StaticService.getPrivacyPolicy());
  return { privacyPolicy };
};

export const refreshPrivacyPolicyTask = {
  reset: resetPrivacyPolicy,
  request: requestPrivacyPolicy,
  receive: receivedPrivacyPolicy,
};

export const refreshPrivacyPolicy = createRefreshAction(
  refreshPrivacyPolicyTask,
);
