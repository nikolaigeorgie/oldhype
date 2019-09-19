import { baseArrayState } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
import { RECEIVED_CATEGORIES, RESET_CATEGORIES } from './actions';

/* Initial State */
const initialState = {
  ...baseArrayState,
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_CATEGORIES:
      return {
        ...state,
        loaded: true,
        data: { results: action.payload },
      };
    case RESET_CATEGORIES:
      return initialState;
    default:
      return state;
  }
}
