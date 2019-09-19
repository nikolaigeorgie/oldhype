/* Testing file for various api calls */
import { refreshBrandsTask } from '../../redux/Inventory/Brands/actions';
import { refreshCategoriesTask } from '../../redux/Inventory/Categories/actions';
import {
  refreshMainProducts,
  refreshPopularProducts,
  refreshRecentProducts,
  getTopTrending,
  getHighestOffersOnProducts,
  refreshNewProducts,
} from '../Inventory/Products/actions';
import { refreshSubcategoriesTask } from '../../redux/Inventory/Subcategories/actions';
import { createBulkRefreshAction } from '../../lib/ReduxUtils';
import { refreshCreditCards, refreshNotifications } from '../User/Data/actions';
import { refreshAddresses } from '../Shipping/Addresses/actions';
import { refreshBestDeals } from '../Analytics/Deals/actions';
import {
  refreshSizesTask,
  refreshSettingsTask,
  refreshFeesTask,
} from '../Static/Snippets/actions';

export function loadCoreData() {
  return async dispatch =>
    dispatch(
      createBulkRefreshAction([
        refreshBrandsTask,
        refreshCategoriesTask,
        refreshSubcategoriesTask,
        refreshSizesTask,
        refreshFeesTask,
        refreshSettingsTask,
      ])(),
    );
}

export function fetchUserData(uid) {
  return async dispatch =>
    Promise.all([
      dispatch(refreshNotifications(uid)),
      dispatch(refreshAddresses(uid)),
      dispatch(refreshCreditCards(uid)),
    ]);
}

export function refreshMainTab1() {
  const TRENDING_NUMBER_OF_ITEMS = 10;
  const TRENDING_OFFSET = 0;

  return async dispatch =>
    Promise.all([
      dispatch(getTopTrending(TRENDING_NUMBER_OF_ITEMS, TRENDING_OFFSET)),
      dispatch(getHighestOffersOnProducts()),
      dispatch(refreshBestDeals()),
    ]);
}

export function refreshMainTab2() {
  return async dispatch =>
    dispatch(
      refreshPopularProducts({
        availability: 'all',
      }),
    );
}
