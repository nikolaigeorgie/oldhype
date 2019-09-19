import { baseArrayState } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
import { RECEIVED_ADDRESSES, RESET_ADDRESSES, DELETE_ADDRESS } from './actions';

/* Initial State */
const initialState = {
  ...baseArrayState,
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_ADDRESSES:
      return {
        ...state,
        loaded: true,
        data: { results: action.payload },
      };
    case RESET_ADDRESSES:
      return initialState;
    case DELETE_ADDRESS:
      return {
        ...state,
        data: { results: action.payload },
      };
    default:
      return state;
  }
}
