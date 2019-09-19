import { Animated } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';

import {
  PRODUCT_FEED_ANIMATED,
  TAB_BAR_ANIMATED,
  ANIMATE_HOME_SCROLL,
  ANIMATE_SEARCH_SCROLL,
  TAB_BAR_SWITCHED,
} from './actions';

// Initial State
const initialState = {
  tabBarBottom: new Animated.Value(0),
  isDown: true,
  navBarTop: new Animated.Value(ifIphoneX(25) || 0),
  isHomeScrolledToTop: false,
  isSearchScrolledToTop: false,
  currentTabBarItem: 0,
};

// Reducer
export default function reducer(state = initialState, action = {}) {
  switch (action.type) {
    case PRODUCT_FEED_ANIMATED:
      return {
        ...state,
        tabBarBottom: action.tabBarBottom,
        navBarTop: action.navBarTop,
        isDown: action.isDown,
      };
    case TAB_BAR_ANIMATED:
      return { ...state, tabBarBottom: action.payload };
    default:
      return state;

    case ANIMATE_HOME_SCROLL:
      return { ...state, isHomeScrolledToTop: action.payload };

    case ANIMATE_SEARCH_SCROLL:
      return { ...state, isSearchScrolledToTop: action.payload };
    case TAB_BAR_SWITCHED:
      return {
        ...state,
        currentTabBarItem: action.payload,
      };
  }
}
