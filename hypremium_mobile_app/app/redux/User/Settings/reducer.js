/* Actions */
import {
  RECEIVED_USER_SETTINGS,
  RESET_USER_SETTINGS,
  RECEIVE_USER_SETTINGS,
} from './actions';

/* Initial State */
const initialState = {
  loaded: false,
  id: 0,
  emailOrderStatus: false,
  emailSellerStatus: false,
  emailWishlistStatus: false,
  pushEnabled: false,
  pushOrderStatus: false,
  pushSellerStatus: false,
  pushWishlistStatus: false,
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_USER_SETTINGS:
      return {
        ...state,
        ...action.payload,
        loaded: true,
      };
    case RESET_USER_SETTINGS:
      return initialState;
    default:
      return state;
  }
}
