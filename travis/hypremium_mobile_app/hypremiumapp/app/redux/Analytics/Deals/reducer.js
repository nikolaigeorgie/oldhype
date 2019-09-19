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
        ...state,
        loaded: true,
        data: { results: action.payload },
      };
    case RESET_DEALS.MAIN:
      return {
        ...state.deals,
        loaded: false,
        data: { results: [] },
      };
    default:
      return state;
  }
}
