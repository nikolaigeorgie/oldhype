import { baseArrayState } from '../../../lib/ReduxUtils/api-utils';

/* Actions */
import { RECEIVED_SUBCATEGORIES, RESET_SUBCATEGORIES } from './actions';

/* Initial State */
const initialState = {
  ...baseArrayState,
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_SUBCATEGORIES:
      return {
        ...state,
        loaded: true,
        data: { results: action.payload },
      };
    case RESET_SUBCATEGORIES:
      return initialState;
    default:
      return state;
  }
}
