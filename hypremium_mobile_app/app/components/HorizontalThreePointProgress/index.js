import React, { Component } from 'react';
import PropTypes from 'prop-types';
import HorizontalThreePointProgressScreen from './Views';

class HorizontalThreePointProgress extends Component {
  render() {
    return (
      <HorizontalThreePointProgressScreen
        firstLabel={this.props.firstLabel}
        secondLabel={this.props.secondLabel}
        thirdLabel={this.props.thirdLabel}
        firstCompleted={this.props.firstCompleted}
        secondCompleted={this.props.secondCompleted}
        thirdCompleted={this.props.thirdCompleted}
        shippingRejected={this.props.shippingRejected}
        authenticationRejected={this.props.authenticationRejected}
        deliveryFailed={this.props.deliveryFailed}
      />
    );
  }
}

HorizontalThreePointProgress.defaultProps = {
  deliveryFailed: false,
};

HorizontalThreePointProgress.propTypes = {
  deliveryFailed: PropTypes.bool,
  firstLabel: PropTypes.string.isRequired,
  secondLabel: PropTypes.string.isRequired,
  thirdLabel: PropTypes.string.isRequired,
  firstCompleted: PropTypes.bool.isRequired,
  secondCompleted: PropTypes.bool.isRequired,
  thirdCompleted: PropTypes.bool.isRequired,
  shippingRejected: PropTypes.bool.isRequired,
  authenticationRejected: PropTypes.bool.isRequired,
};

export default HorizontalThreePointProgress;
