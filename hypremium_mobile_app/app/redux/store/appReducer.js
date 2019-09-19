import { reducer as network } from 'react-native-offline';
import { combineReducers } from 'redux';

import notificationsReducer from '../Notifications/reducer';
import coreReducer from '../Core/reducer';
import userReducer from '../User/reducer';
import inventoryReducer from '../Inventory/reducer';
import shippingReducer from '../Shipping/reducer';
import staticReducer from '../Static/reducer';
import stylesReducer from '../Styles/reducer';
import analyticsReducer from '../Analytics/reducer';
import cardsReducer from '../Cards/reducer';
import internetListenerReducer from '../InternetListener/reducer';
import filtersReducer from '../Filter/reducer';
import {
  RECEIVE_USER_NOTIFICATIONS,
  RECIEVE_NEXT_NOTIFICATIONS_PAGE,
  APPEND_NEW_NOTIFICATIONS,
  RECEIVE_UPDATED_NOTIFICATIONS,
  CLEAR_BADGE_NUMBER,
  UPDATE_TOUCHED_ITEM,
  TOGGLE_TOUCHED_BOOL,
  REMOVE_DELETED_NOTIFICATION,
} from './actions';

const initialState = {
  unviewed: 0,
  results: [
    { title: 'Today: ', data: [] },
    { title: 'This Week', data: [] },
    { title: 'This Month', data: [] },
    { title: 'Earlier', data: [] },
  ],
  notificationTouched: false,
};

export default function reducer(state = initialState, action = {}) {
  switch (action.type) {
    case RECEIVE_USER_NOTIFICATIONS:
      return {
        ...state,
        ...action.payload,
      };
    case RECIEVE_NEXT_NOTIFICATIONS_PAGE:
      return {
        ...state,
        ...action.payload,
        results: state.results.map((section, index) => ({
          ...section,
          data: section.data.concat(action.payload.results[index].data),
        })),
      };
    case APPEND_NEW_NOTIFICATIONS:
      return {
        ...state,
        ...action.payload,
        results: state.results.map((section, index) => ({
          ...section,
          data: action.payload.results[index].data.concat(section.data),
        })),
      };
    case CLEAR_BADGE_NUMBER:
      return {
        ...state,
        unviewed: action.payload,
      };
    case RECEIVE_UPDATED_NOTIFICATIONS:
      return {
        ...state,
        results: action.payload.results,
        unviewed: action.payload.unviewed,
      };
    case UPDATE_TOUCHED_ITEM:
      return {
        ...state,
        results: action.payload.results,
        notificationTouched: action.payload.notificationTouched,
      };
    case TOGGLE_TOUCHED_BOOL:
      return {
        ...state,
        notificationTouched: action.payload,
      };
    case REMOVE_DELETED_NOTIFICATION:
      return {
        ...state,
        results: action.payload,
      };
    default:
      return state;
  }
}

export default combineReducers({
  notifications: notificationsReducer,
  core: coreReducer,
  user: userReducer,
  inventory: inventoryReducer,
  shipping: shippingReducer,
  static: staticReducer,
  styles: stylesReducer,
  analytics: analyticsReducer,
  cards: cardsReducer,
  networkListener: internetListenerReducer,
  network,
  filter: filtersReducer,
});
