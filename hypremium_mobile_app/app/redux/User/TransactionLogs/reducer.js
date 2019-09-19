/* Actions */
import { RECEIVED_TRANSACTION_LOGS, RESET_TRANSACTION_LOGS } from './actions';

/* Initial State */
const initialState = {
  loaded: false,
  data: { results: [] },
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RESET_TRANSACTION_LOGS:
      return {
        ...state,
        loaded: true,
        data: action.payload,
      };
    case RECEIVED_TRANSACTION_LOGS:
      return {
        ...state,
        loaded: true,
        data: { results: [...state.data.results, ...action.payload.results] },
      };
    default:
      return state;
  }
}
