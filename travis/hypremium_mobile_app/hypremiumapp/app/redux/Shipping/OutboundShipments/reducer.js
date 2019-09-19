import { baseArrayState } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
import {
  RECEIVED_OUTBOUND_SHIPMENTS,
  RESET_OUTBOUND_SHIPMENTS,
} from './actions';

/* Initial State */
const initialState = {
  ...baseArrayState,
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_OUTBOUND_SHIPMENTS:
      return {
        ...state,
        loaded: true,
        data: action.payload,
      };
    case RESET_OUTBOUND_SHIPMENTS:
      return initialState;
    default:
      return state;
  }
}
