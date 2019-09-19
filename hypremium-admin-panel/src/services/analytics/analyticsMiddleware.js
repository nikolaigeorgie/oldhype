import topViewedProductsMiddleware from './topViewedProducts/middleware';
import userTotalMiddleware from './userTotal/middleware';
import pendingListingTotalMiddleware from './pendingListingTotal/middleware';
import liveListingTotalMiddleware from './liveListingTotal/middleware';
import inboundOrderTotalMiddleware from './inboundOrderTotal/middleware';
import pendingSellerTotalMiddleware from './pendingSellerTotal/middleware';
import approvedSellerTotalMiddleware from './approvedSellerTotal/middleware';

export default [
  topViewedProductsMiddleware,
  userTotalMiddleware,
  pendingListingTotalMiddleware,
  liveListingTotalMiddleware,
  inboundOrderTotalMiddleware,
  approvedSellerTotalMiddleware,
  pendingSellerTotalMiddleware,
];
