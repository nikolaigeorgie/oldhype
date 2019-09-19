import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import ShippingDetail from '../ShipmentDetail';
import Header from '../Base/Header';
import './index.css';

class ShippingDetails extends PureComponent {
  render() {
    const { shipment, title } = this.props;
    if(shipment.label_url === '') {
      return null;
    }
    return (
      <div className={'shipping-details-container order-profile'}>
        {shipment && (
          <div>
            <Header title={title} />
            <ShippingDetail details={shipment} />
          </div>
        )}
      </div>
    );
  }
}
ShippingDetails.propTypes = {
  shipment: PropTypes.object,
  title: PropTypes.string,
};

export default ShippingDetails;
