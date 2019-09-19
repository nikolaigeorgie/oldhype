import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import GraphModalLightBox from './View';

class GraphModal extends PureComponent {
  render() {
    return (
      <GraphModalLightBox
        verticalPercent={0.8}
        horizontalPercent={1}
        lastSoldPrice={this.props.lastSoldPrice}
        componentId={this.props.componentId}
        productId={this.props.productId}
        closeModal={this.props.closeModal}
      />
    );
  }
}

GraphModal.propTypes = {
  lastSoldPrice: PropTypes.number.isRequired,
  productId: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
  closeModal: PropTypes.func.isRequired,
};

export default GraphModal;
