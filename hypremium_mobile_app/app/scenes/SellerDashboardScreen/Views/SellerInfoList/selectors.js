import { createSelector } from 'reselect';
import { getSellerFeeDecimal } from '../../../../lib/utils/SellerUtils';

const pendingBalanceItem = state => ({
  title: 'Pending Balance',
  value: `${state.user.sellerProfile.unauthenticatedBalance / 100}`,
  type: 'usd',
  key: 'PendingBalance',
});

const availableBalanceItem = state => ({
  title: 'Available Balance',
  value: state.user.sellerProfile.authenticatedBalance / 100,
  type: 'usd',
  key: 'AuthenticatedBalance',
});

const awaitingShipmentItem = state => ({
  title: 'Awaiting Shipment',
  value: state.inventory.listings.sold.data.count,
  type: 'number',
  key: 'AwaitingShipment',
});

const transactionFeeItem = state => ({
  title: 'Transaction Fee',
  value:
    getSellerFeeDecimal(
      state.user.sellerProfile.points,
      state.static.snippets.fees,
    ) * 100,
  type: 'percent',
  key: 'TransactionFee',
});

export const sellerInfoData = createSelector(
  availableBalanceItem,
  pendingBalanceItem,
  transactionFeeItem,
  awaitingShipmentItem,
  (a, b, c, d) => [a, b, c, d],
);
