import { combineReducers } from 'redux';
import topViewedProducts from './topViewedProducts/reducer';
import userTotal from './userTotal/reducer';
import pendingListingTotal from './pendingListingTotal/reducer';
import liveListingTotal from './liveListingTotal/reducer';
import inboundOrderTotal from './inboundOrderTotal/reducer';
import pendingSellerTotal from './pendingSellerTotal/reducer';
import approvedSellerTotal from './approvedSellerTotal/reducer';

const analytics = combineReducers({
  topViewedProducts,
  userTotal,
  pendingListingTotal,
  liveListingTotal,
  inboundOrderTotal,
  pendingSellerTotal,
  approvedSellerTotal,
});

export default analytics;
