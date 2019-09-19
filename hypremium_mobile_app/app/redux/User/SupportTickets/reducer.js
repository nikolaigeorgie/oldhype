import { baseArrayState } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
import { RECEIVED_SUPPORT_TICKETS, RESET_SUPPORT_TICKETS } from './actions';

/* Initial State */
const initialState = {
  ...baseArrayState,
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_SUPPORT_TICKETS:
      return {
        ...state,
        loaded: true,
        data: action.payload,
      };
    case RESET_SUPPORT_TICKETS:
      return initialState;
    default:
      return state;
  }
}
