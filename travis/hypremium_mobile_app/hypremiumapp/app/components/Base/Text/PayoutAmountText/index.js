import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import PayoutAmountTextView from './Views';

class PayoutAmountText extends PureComponent {
  render() {
    return (
      <PayoutAmountTextView
        payoutAmount={[this.props.payoutAmount]}
        top={this.props.top}
      />
    );
  }
}

PayoutAmountText.propTypes = {
  payoutAmount: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired,
  top: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

PayoutAmountText.defaultProps = {
  top: 0,
};

export default PayoutAmountText;
