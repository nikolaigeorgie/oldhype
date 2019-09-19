import { UserService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import { createRefreshAction } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
export const RECEIVED_SUPPORT_TICKETS = 'HP.USER.SUPPORT_TICKETS.RECEIVED_DATA';
export const RESET_SUPPORT_TICKETS = 'HP.USER.SUPPORT_TICKETS.RESET_DATA';

/* Action Creators */
export const resetSupportTickets = createAction(RESET_SUPPORT_TICKETS);
export const receivedSupportTickets = createAction(RECEIVED_SUPPORT_TICKETS);

/* Thunks */
export const indexSupportTickets = () => async dispatch => {
  const supportTickets = await dispatch(UserService.supportTickets.index());
  return supportTickets;
};

export const refreshSupportTickets = createRefreshAction({
  reset: resetSupportTickets,
  request: indexSupportTickets,
  receive: receivedSupportTickets,
});
