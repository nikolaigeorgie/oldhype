import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import PaymentSummaryView from './PaymentSummaryView';

class PaymentSummary extends PureComponent {
  render() {
    return (
      <PaymentSummaryView
        inFocus={this.props.inFocus}
        presentCouponModal={this.props.presentCouponModal}
      />
    );
  }
}

PaymentSummary.propTypes = {
  inFocus: PropTypes.bool.isRequired,
  presentCouponModal: PropTypes.func.isRequired,
};

export default PaymentSummary;
