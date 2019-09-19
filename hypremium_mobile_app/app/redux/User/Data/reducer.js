/* Actions */
import {
  RECEIVED_CREDIT_CARDS,
  RECEIVED_USER_DATA,
  RESET_CREDIT_CARDS,
  RESET_USER_DATA,
  RECEIVED_USER_FAVORITES,
  RESET_NOTIFICATIONS,
  RECEIVED_NOTIFICATIONS,
  FETCH_UNVIEWED_NOTIFICATIONS,
  REMOVE_DELETED_NOTIFICATION,
  GET_CUSTOMER_TOKEN,
  POP_NOTIFICATIONS,
  UPDATE_DEFAULT_ADDRESS,
  CLEAR_BADGE_NUMBER,
  UPDATE_USER_LOCALLY,
} from './actions';

/* Initial State */
const initialState = {
  loaded: false,
  uuid: '',
  username: '',
  fullName: '',
  phoneNumber: '',
  email: '',
  onboardingStatus: '',
  brandIds: [],
  clothingSize: '',
  pantSize: '',
  shoeSize: '',
  creditCards: { loaded: false, data: [] },
  favoriteIds: [],
  notifications: { loaded: false, new: [], earlier: [], unviewed: 0 },
};

/* Reducer */
export default function reducer(state = initialState, action) {
  const payload = action.payload === null ? [] : action.payload;
  switch (action.type) {
    case UPDATE_USER_LOCALLY:
      return {
        ...state,
        ...action.payload,
      };
    case RECEIVED_USER_DATA:
      return {
        ...state,
        ...action.payload,
        loaded: true,
      };
    case RESET_USER_DATA:
      return initialState;
    case RECEIVED_CREDIT_CARDS:
      return {
        ...state,
        creditCards: {
          ...state.creditCards,
          loaded: true,
          data: payload,
        },
      };
    case RESET_CREDIT_CARDS:
      return {
        ...state,
        creditCards: { loaded: false, data: [] },
      };
    case RECEIVED_USER_FAVORITES:
      return {
        ...state,
        favoriteIds: action.payload,
      };
    case RESET_NOTIFICATIONS:
      return {
        ...state,
        notifications: {
          ...state.notifications,
          earlier: [],
          new: [],
          loaded: false,
          unviewed: 0,
        },
      };
    case FETCH_UNVIEWED_NOTIFICATIONS:
      return {
        ...state,
        notifications: {
          ...state.notifications,
          unviewed: action.payload,
        },
      };
    case RECEIVED_NOTIFICATIONS:
      return {
        ...state,
        notifications: {
          ...state.notifications,
          new: payload.new,
          earlier: payload.earlier,
          loaded: true,
        },
      };
    case REMOVE_DELETED_NOTIFICATION:
      return {
        ...state,
        notifications: {
          ...state.notifications,
          new: payload.new,
          earlier: payload.earlier,
          loaded: true,
        },
      };
    case POP_NOTIFICATIONS:
      return {
        ...state,
        notifications: {
          ...state.notifications,
          new: [...payload, ...state.notifications.new],
        },
      };
    case UPDATE_DEFAULT_ADDRESS:
      return {
        ...state,
        defaultAddress: payload,
      };
    default:
      return state;
  }
}
