/* Actions */
import {
  RECEIVED_SIZES,
  RECEIVED_FAQ,
  RESET_FAQ,
  RESET_SIZES,
} from './actions';

/* Initial State */
const initialState = {
  loaded: false,
  faq: [{ id: '', type: '' }],
  sizes: { clothingSizes: [], pantSizes: [], shoeSizes: [] },
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_SIZES:
      return {
        ...state,
        ...action.payload,
        loaded: true,
      };
    case RECEIVED_FAQ:
      return {
        ...state,
        ...action.payload,
        loaded: true,
      };
    case RESET_SIZES:
      return initialState;
    case RESET_FAQ:
      return initialState;
    default:
      return state;
  }
}
