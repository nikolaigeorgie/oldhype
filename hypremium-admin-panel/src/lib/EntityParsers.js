export const entityDDMenu = (entities) => {
  return entities.map((entity) => ({
    value: entity.id,
    name: entity.name,
  }));
};

export const orderStatesDDMenu = [
  'order_submitted',
  'declined_ownership',
  'time_out_ownership',
  'seller_accepted',
  'declined_shipment',
  'time_out_shipment',
  'seller_shipped_to_warehouse',
  'package_lost_to_warehouse',
  'warehouse_received',
  'warehouse_accepted',
  'warehouse_shipped_to_customer',
  'delivered_to_customer',
  'package_lost_to_customer',
  'warehouse_rejected',
  'warehouse_shipped_back_to_seller',
  'delivered_to_seller',
  'package_lost_to_seller',
].map((state) => ({ value: state, name: state }));

export const listingStatesDDMenu = [
  'app_rejected',
  'authenticated',
  'confirmed',
  'deactivated',
  'declined_ownership',
  'declined_shipment',
  'listed',
  'pending',
  'pending_product',
  'received_by_customer',
  'received_by_seller',
  'shipped_to_customer',
  'shipped_to_seller',
  'shipped_to_warehouse',
  'sold',
  'time_out_expired',
  'time_out_ownership',
  'time_out_shipment',
  'warehouse_rejected',
].map((state) => ({ value: state, name: state }));

export const sellerStatesDDMenu = [
  'pending',
  'rejected',
  'waiting_for_stripe',
  'approved',
].map((state) => ({ value: state, name: state }));

export const stripeStatusDDMenu = [
  'pending',
  'verified',
  'unverified',
].map((state) => ({ value: state, name: state }));
