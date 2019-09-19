import { baseArrayState } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
import { RECEIVED_BRANDS, RESET_BRANDS } from './actions';

/* Initial State */
const initialState = {
  ...baseArrayState,
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_BRANDS:
      return {
        ...state,
        loaded: true,
        data: { results: action.payload },
      };
    case RESET_BRANDS:
      return initialState;
    default:
      return state;
  }
}
