import React, { PureComponent } from 'react';
import Details from './Details';
import OrderPhoto from './OrderPhoto';
import StateController from './StateController';
import PropTypes from 'prop-types';
import './index.css';

class OrderContent extends PureComponent {
  render() {
    const { order } = this.props;
    const orderPhotoUrl = order.listing.product.photos[0];
    const details = [
      { key: 'Order Number', value: `Order Number #${order.order_number}` },
      {
        key: 'State: ',
        value: order.state
          .split('_')
          .map(el => el.charAt(0).toUpperCase() + el.slice(1))
          .join(' ')
      },
      { key: 'Price', value: `$${order.charge_amount / 100}` },
      { key: 'Product Name: ', value: order.listing.product.name },
      { key: 'Category: ', value: order.listing.product.subcategory.name },
      {
        key: 'Subcategory: ',
        value: order.listing.product.subcategory.category.name
      },
      { key: 'Product ID: ', value: order.listing.product.id },
      {
        key: 'Product SKU: ',
        value: order.listing.product.sku || 'Not available'
      },
      {
        key: 'Product Color: ',
        value: order.listing.product.color || 'Not available'
      },
      { key: 'Product Size: ', value: order.listing.size },
      { key: 'User ID: ', value: order.user_id },
      { key: 'Seller ID: ', value: order.listing.seller_profile_id }
    ];

    const orderState = order.state;
    return (
      <div className="order-content">
        <OrderPhoto orderPhotoUrl={orderPhotoUrl} />
        <Details details={details} />
        <StateController
          orderState={orderState}
          id={`${order.order_number}`}
          orderId={order.id}
        />
      </div>
    );
  }
}

OrderContent.propTypes = {
  order: PropTypes.shape({
    state: PropTypes.string.isRequired,
    charge_amount: PropTypes.number.isRequired,
    id: PropTypes.number.isRequired,
    user_id: PropTypes.string.isRequired,
    inbound_shipment: PropTypes.object.isRequired,
    listing: PropTypes.shape({
      seller_profile_id: PropTypes.string.isRequired,
      size: PropTypes.string.isRequired,
      product: PropTypes.shape({
        photos: PropTypes.array.isRequired,
        color: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        id: PropTypes.number.isRequired,
        sku: PropTypes.string.isRequired
      })
    }).isRequired
  }).isRequired
};

export default OrderContent;
