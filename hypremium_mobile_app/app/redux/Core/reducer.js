/* Actions */
import { BEGIN_STARTUP, END_STARTUP, SET_AUTH_STATUS } from './actions';

/* Initial State */
const initialAppState = {
  loaded: false,
  status: 'dormant',
  authenticated: false,
};

/* Reducer */
export default function reducer(state = initialAppState, action) {
  switch (action.type) {
    case BEGIN_STARTUP:
      return {
        ...state,
        status: 'loading',
      };
    case END_STARTUP:
      return {
        ...state,
        status: 'ready',
        loaded: true,
      };
    case SET_AUTH_STATUS:
      return {
        ...state,
        authenticated: action.payload,
      };
    default:
      return state;
  }
}
