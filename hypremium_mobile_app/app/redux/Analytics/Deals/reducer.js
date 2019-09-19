import { baseArrayState } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
import { RECEIVED_DEALS, RESET_DEALS } from './actions';

/* Initial State */
const initialState = {
  ...baseArrayState,
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_DEALS.MAIN:
      return {
        ...state.deals,
        loaded: true,
        data: action.payload,
      };
    case RESET_DEALS.MAIN:
      return {
        ...state.deals,
        loaded: false,
        ...baseArrayState,
      };
    default:
      return state;
  }
}
