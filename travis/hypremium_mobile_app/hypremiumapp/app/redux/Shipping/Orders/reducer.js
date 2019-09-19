import { baseArrayState } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
import { RECEIVED_ORDERS, RESET_ORDERS } from './actions';

/* Initial State */
const initialState = {
  ...baseArrayState,
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_ORDERS:
      return {
        ...state,
        loaded: true,
        data: { results: action.payload },
      };
    case RESET_ORDERS:
      return initialState;
    default:
      return state;
  }
}
