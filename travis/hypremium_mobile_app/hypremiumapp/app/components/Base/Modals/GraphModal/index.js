import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import GraphModalLightBox from './View';

class GraphModal extends PureComponent {
  render() {
    return (
      <GraphModalLightBox
        verticalPercent={0.8}
        horizontalPercent={1}
        onModalHide={this.props.onModalHide}
        lastSoldPrice={this.props.lastSoldPrice}
        productId={this.props.productId}
      />
    );
  }
}

GraphModal.propTypes = {
  onModalHide: PropTypes.func.isRequired,
  lastSoldPrice: PropTypes.number.isRequired,
  productId: PropTypes.number.isRequired,
};

export default GraphModal;
