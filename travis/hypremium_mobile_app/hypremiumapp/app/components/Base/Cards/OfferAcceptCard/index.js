import React, { Component } from 'react';
import PropTypes from 'prop-types';
import OfferAcceptCardView from './Views';

class OfferAcceptCard extends Component {
  render() {
    return (
      <OfferAcceptCardView
        chargeAmount={this.props.chargeAmount}
        onPressAccept={this.props.onPressAccept}
        onPressHide={this.props.onPressHide}
      />
    );
  }
}

OfferAcceptCard.propTypes = {
  chargeAmount: PropTypes.number.isRequired,
  onPressAccept: PropTypes.func.isRequired,
  onPressHide: PropTypes.func.isRequired,
};

export default OfferAcceptCard;
