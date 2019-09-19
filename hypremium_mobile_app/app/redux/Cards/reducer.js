/* Actions */
import { CARD_SCANNED, CLEAR_STATE } from './actions';

/* Initial State */
const initialAppState = {
  scannedCard: '',
};

/* Reducer */
export default function reducer(state = initialAppState, action) {
  switch (action.type) {
    case CARD_SCANNED:
      return {
        scannedCard: action.payload,
      };
    case CLEAR_STATE:
      return {
        scannedCard: '',
      };
    default:
      return state;
  }
}
