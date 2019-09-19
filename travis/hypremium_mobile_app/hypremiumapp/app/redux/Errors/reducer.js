/* Actions */
import { ERROR_OCCURRED, RESET_ERRORS } from './actions';

/* Initial State */
const initialState = {
  errors: [
    // 'Problems happened somewhere in the codebase.',
    // 'Fix this warning please.',
    // 'That email has already been taken multiple times before. Be more original.',
  ],
};

/* Reducer */
export default function reducer(state = initialState, action = {}) {
  switch (action.type) {
    case ERROR_OCCURRED:
      return { ...state, errors: [...state.errors, action.payload] };
    case RESET_ERRORS:
      return { ...state, errors: [] };
    default:
      return state;
  }
}
