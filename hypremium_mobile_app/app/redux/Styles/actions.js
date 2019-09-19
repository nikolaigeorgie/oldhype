// Actions
export const TAB_BAR_ANIMATED = 'TAB_BAR_ANIMATED';

export const SET_CURRENT_STORE_TAB = 'HP.USER.SET_CURRENT_STORE_TAB';
export const TOGGLE_SHOP_ALL_TAB_STATE = 'HP.USER.TOGGLE_SHOP_ALL_TAB_STATE';
export const TOGGLE_POPULAR_TAB_STATE = 'HP.USER.TOGGLE_POPULAR_TAB_STATE ';
export const TOGGLE_RECENT_TAB_STATE = 'HP.USER.TOGGLE_RECENT_TAB_STATE';
export const TOGGLE_SEARCH_RESULTS_TAB_STATE =
  'HP.USER.TOGGLE_SEARCH_RESULTS_TAB_STATE';
export const PRODUCT_FEED_ANIMATED = 'HP.PRODUCT_FEED_ANIMATED';

export const ANIMATE_HOME_SCROLL = 'HP.ANIMATE_HOME_SCROLL';
export const ANIMATE_SEARCH_SCROLL = 'HP.ANIMATE_SEARCH_SCROLL';
export const TAB_BAR_SWITCHED = 'TAB_BAR_SWITCHED';

export function c(showGrid) {
  return { type: TOGGLE_SHOP_ALL_TAB_STATE, showGrid };
}

export function togglePopularTabState(showGrid) {
  return { type: TOGGLE_POPULAR_TAB_STATE, showGrid };
  TOGGLE_POPULAR_TAB_STATE;
}

export function toggleSearchResultsGrid(showGrid) {
  return { type: TOGGLE_SEARCH_RESULTS_TAB_STATE, showGrid };
}

export function toggleRecentTabState(showGrid) {
  return { type: TOGGLE_RECENT_TAB_STATE, showGrid };
}

export function setCurrentStoreTab(currentStoreTab) {
  return { type: SET_CURRENT_STORE_TAB, currentStoreTab };
}

export function animateProductFeed(tabBarBottom, navBarTop, isDown) {
  return {
    type: PRODUCT_FEED_ANIMATED,
    tabBarBottom,
    navBarTop,
    isDown,
  };
}

export function animateSearchFeed(payload) {
  return { type: TAB_BAR_ANIMATED, payload };
}

export function animateHomeScroll(payload) {
  return { type: ANIMATE_HOME_SCROLL, payload };
}

export function animateSearchScroll(payload) {
  return { type: ANIMATE_SEARCH_SCROLL, payload };
}

export function tabBarSwitched(payload) {
  return { type: TAB_BAR_SWITCHED, payload };
}
