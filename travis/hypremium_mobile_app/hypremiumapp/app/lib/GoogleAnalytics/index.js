import {
  GoogleAnalyticsTracker,
  GoogleAnalyticsSettings,
} from 'react-native-google-analytics-bridge';

// true stops package from logging events to GA.
GoogleAnalyticsSettings.setDryRun(false);

const tracker = new GoogleAnalyticsTracker('UA-121076817-3');

export const GA_CATEGORIES = {
  viewPressed: 'viewPressed',
  buttonPressed: 'buttonPressed',
  scrollTracking: 'scrollTracking',
};

export const GA_ACTIONS = {
  viewBrand: 'viewBrand',
  viewCategory: 'viewCategory',
  viewSubCategory: 'viewSubCategory',
  viewProductDetail: 'viewProductDetail',
  favorite: 'favorite',
  unfavorite: 'unfavorite',
  search: 'search',
  searchToBuy: 'searchToBuy',
  searchToSell: 'searchToSell',
  distanceScrolled: 'distanceScrolled',
};

/*
* @param {object} label: payload for GA event
*
* normalizes payload label to prevent mishaps such as having google analytics from counting the
* following search terms as distinct:
*
*" Air Jordan" and "air jordan   "
* */
function prep(label) {
  return label.trim().toLowerCase();
}

/*
* @param {string} category: the event category
* @param {string} action: the event action
* @param {object} payload: event label:{string} and value:{number} each key is optional
* */

/* eslint-disable no-param-reassign */
export function trackScreenEvent(category, action, payload = null) {
  if (payload.label) {
    payload.label = prep(payload.label);
  }
  tracker.trackEvent(category, action, payload);
}
/* eslint-enable no-param-reassign */

/*
* @param {string} screenName: name of the screen to track
* */
export function trackScreenView(screenName) {
  tracker.trackScreenView(screenName);
}

/*
* when using scroll tracker,
* update start position on list's onScrollBeginDrag method
*
* call recordDistanceTraveled in both the onScrollEndDrag and
* onMomentumScrollEnd methods.
*
* both values are the lists y value at the point the method is called.
*
* scrollevent: e.nativeEvent.contentOffset.y
* */
class ScrollTracker {
  constructor() {
    this.startPosition = 0;
  }

  recordDistanceTraveled(endPosition) {
    const distance = Math.abs(endPosition - this.startPosition);
    const { scrollTracking: category } = GA_CATEGORIES;
    const { distanceScrolled: action } = GA_ACTIONS;
    const payload = {
      value: distance,
    };
    tracker.trackEvent(category, action, payload);
  }
}

export const scrollTracker = new ScrollTracker();
