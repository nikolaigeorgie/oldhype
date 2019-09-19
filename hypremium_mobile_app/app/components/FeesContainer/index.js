import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import FeesContainerView from './Views';

class FeesContainer extends PureComponent {
  render() {
    return <FeesContainerView {...this.props} />;
  }
}

FeesContainer.propTypes = {
  sellerShippingCost: PropTypes.number,
  listingFee: PropTypes.string,
  feeAmount: PropTypes.string,
  stripeFee: PropTypes.string,
};

FeesContainer.defaultProps = {
  sellerShippingCost: 0,
  listingFee: '',
  feeAmount: '',
  stripeFee: '2.9% + $2.30',
};

export default FeesContainer;
