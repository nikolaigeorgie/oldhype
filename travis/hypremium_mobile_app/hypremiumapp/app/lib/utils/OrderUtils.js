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
];

export const OrderSortLabels = [
  'All',
  'Ordered',
  'Shipped to Hypremium',
  'Delivered to Hypremium',
  'Verified',
  'Shipping to You',
  'Completed',
];

export const getOrderSortValue = input => {
  const states = {
    All: AllOrderStates.join('+'),
    Ordered: 'order_submitted',
    'Shipped to Hypremium': 'seller_shipped_to_warehouse',
    'Delivered to Hypremium': 'warehouse_received+package_lost_to_warehouse',
    Verified: 'warehouse_accepted',
    'Shipping to You': 'warehouse_shipped_to_customer',
    Completed:
      'time_out_shipment+warehouse_rejected+warehouse_rejected+warehouse_shipped_to_seller+delivered_to_seller+package_lost_to_seller+package_lost_to_customer+delivered_to_customer',
  };

  return states[input] ? states[input] : input;
};
