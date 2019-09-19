/* Actions */
import {
  RECEIVED_TERMS_OF_SERVICE,
  RESET_PRIVACY_POLICY,
  RECEIVED_PRIVACY_POLICY,
  RESET_TERMS_OF_SERVICE,
} from './actions';

/* Initial State */
const initialState = {
  loaded: false,
  termsOfService: { content: '' },
  privacyPolicy: { content: '' },
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_TERMS_OF_SERVICE:
      return {
        ...state,
        ...action.payload,
        loaded: true,
      };
    case RECEIVED_PRIVACY_POLICY:
      return {
        ...state,
        ...action.payload,
        loaded: true,
      };
    case RESET_PRIVACY_POLICY:
      return initialState;
    case RESET_TERMS_OF_SERVICE:
      return initialState;
    default:
      return state;
  }
}
