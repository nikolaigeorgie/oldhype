import { baseArrayState } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
import { RECEIVED_INBOUND_SHIPMENTS, RESET_INBOUND_SHIPMENTS } from './actions';

/* Initial State */
const initialState = {
  ...baseArrayState,
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_INBOUND_SHIPMENTS:
      return {
        ...state,
        loaded: true,
        data: action.payload,
      };
    case RESET_INBOUND_SHIPMENTS:
      return initialState;
    default:
      return state;
  }
}
