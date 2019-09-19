import Colors from '../../themes/Colors';

export const orderStateTitle = state => {
  switch (state) {
    case 'order_submitted':
      return 'PURCHASED';
    case 'seller_shipped_to_warehouse':
      return 'SHIPPED TO WAREHOUSE';
    case 'warehouse_received':
      return 'AUTHENTICATING';
    case 'warehouse_rejected':
      return 'FAILED AUTHENTICATION';
    case 'warehouse_accepted':
      return 'WAREHOUSE RECEIVED';
    case 'warehouse_shipped_to_seller':
      return 'FAILED AUTHENTICATION';
    case 'package_lost_to_seller':
      return 'FAILED AUTHENTICATION';
    case 'delivered_to_seller':
      return 'FAILED AUTHENTICATION';
    case 'package_lost_to_warehouse':
      return 'LOST PACKAGE';
    case 'package_lost_to_customer':
      return 'LOST PACKAGE';
    case 'warehouse_shipped_to_customer':
      return 'IN TRANSIT';
    case 'delivered_to_customer':
      return 'RECEIVED';
    case 'declined_shipment':
      return 'SELLER REJECTED';
    case 'declined_ownership':
      return 'SELLER REJECTED';
    case 'time_out_ownership':
      return 'SELLER TIMED OUT';
    case 'time_out_shipment':
      return 'SELLER TIMED OUT';
    case 'error':
      return 'CANCELLED';
    default:
      return '';
  }
};

export const orderStateColor = state => {
  switch (state) {
    case 'order_submitted':
      return Colors.green;
    case 'seller_shipped_to_warehouse':
      return Colors.green;
    case 'warehouse_received':
      return Colors.green;
    case 'warehouse_rejected':
      return Colors.brightRed;
    case 'warehouse_accepted':
      return Colors.green;
    case 'warehouse_shipped_to_seller':
      return Colors.brightRed;
    case 'package_lost_to_seller':
      return Colors.brightRed;
    case 'delivered_to_seller':
      return Colors.brightRed;
    case 'package_lost_to_warehouse':
      return 'gray';
    case 'package_lost_to_customer':
      return 'gray';
    case 'warehouse_shipped_to_customer':
      return Colors.green;
    case 'delivered_to_customer':
      return Colors.green;
    case 'declined_shipment':
      return Colors.brightRed;
    case 'declined_ownership':
      return Colors.brightRed;
    case 'time_out_ownership':
      return Colors.brightRed;
    case 'time_out_shipment':
      return Colors.brightRed;
    case 'error':
      return Colors.brightRed;
    default:
      return Colors.brightRed;
  }
};

export const AllOrderStates = [
  'order_submitted',
  'seller_shipped_to_warehouse',
  'warehouse_received',
  'warehouse_rejected',
  'warehouse_accepted',
  'warehouse_shipped_to_seller',
  'package_lost_to_seller',
  'delivered_to_seller',
  'package_lost_to_warehouse',
  'package_lost_to_customer',
  'warehouse_shipped_to_customer',
  'delivered_to_customer',
  'declined_shipment',
  'declined_ownership',
  'time_out_ownership',
  'time_out_shipment',
  'error',
];

// NEW states I think updated, above have extras. double check before changing or removing above.
const allOrderStates = [
  'delivered_to_customer',
  'delivered_to_seller',
  'error',
  'order_submitted',
  'package_lost_to_customer',
  'package_lost_to_seller',
  'package_lost_to_warehouse',
  'seller_shipped_to_warehouse',
  'time_out_shipment',
  'warehouse_accepted',
  'warehouse_received',
  'warehouse_rejected',
  'warehouse_shipped_to_customer',
  'warehouse_shipped_to_seller',
];

export const orderShipmentFailed = state => {
  const failedStates = new Set([
    'error',
    'package_lost_to_warehouse',
    'time_out_shipment',
    'declined_shipment',
    'declined_ownership',
  ]);
  return failedStates.has(state);
};

export const orderAuthenticationFailed = state => {
  const failedStates = new Set(['warehouse_rejected']);
  return !failedStates.has(state);
};

export const orderDeliveryFailed = state => {
  const failedStates = new Set(['warehouse_shipped_to_seller']);
  return failedStates.has(state);
};

export const hasShippedOrder = state => {
  switch (state) {
    case 'warehouse_shipped_to_seller':
      return true;
    case 'warehouse_shipped_to_customer':
      return true;
    case 'warehouse_rejected':
      return true;
    case 'warehouse_received':
      return true;
    case 'warehouse_accepted':
      return true;
    case 'seller_shipped_to_warehouse':
      return true;
    case 'package_lost_to_warehouse':
      return true;
    case 'package_lost_to_seller':
      return true;
    case 'package_lost_to_customer':
      return true;
    case 'delivered_to_seller':
      return true;
    case 'delivered_to_customer':
      return true;
    default:
      return false;
  }
};

export const hasAuthenticatedOrder = state => {
  switch (state) {
    case 'warehouse_shipped_to_customer':
      return true;
    case 'package_lost_to_customer':
      return true;
    case 'delivered_to_customer':
      return true;
    case 'warehouse_accepted':
      return true;
    default:
      return false;
  }
};

export const hasBeenReceivedOrder = state => {
  switch (state) {
    case 'delivered_to_customer':
      return true;
    default:
      return false;
  }
};

export const OrderSortLabels = [
  { id: 0, value: allOrderStates.join('+'), label: 'All' },
  { id: 1, value: 'order_submitted', label: 'Ordered' },
  {
    id: 2,
    value: 'seller_shipped_to_warehouse',
    label: 'Shipped to Hypremium',
  },
  {
    id: 3,
    value: 'warehouse_received+package_lost_to_warehouse',
    label: 'Delivered to Hypremium',
  },
  { id: 4, value: 'warehouse_accepted', label: 'Verified' },
  { id: 5, value: 'warehouse_shipped_to_customer', label: 'Shipping to You' },
  {
    id: 6,
    value:
      'time_out_shipment+warehouse_rejected+warehouse_rejected+warehouse_shipped_to_seller+delivered_to_seller+package_lost_to_seller+package_lost_to_customer+delivered_to_customer',
    label: 'Completed',
  },
];
