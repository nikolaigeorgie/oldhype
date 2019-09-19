import React, { PureComponent } from 'react';
import { Keyboard } from 'react-native';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PriceGraphModalButtonView from './Views';

class PriceGraphModalButton extends PureComponent {
  constructor(props) {
    super(props);
    this.handleGraphButton = this.handleGraphButton.bind(this);
  }

  handleGraphButton() {
    Keyboard.dismiss();
    NavigationActions.push('graphModal', {
      onModalHide: this.props.onModalHide,
      lastSoldPrice: this.props.lastSoldPrice,
      productId: this.props.productId,
    });
  }

  render() {
    return (
      <PriceGraphModalButtonView handleGraphButton={this.handleGraphButton} />
    );
  }
}

PriceGraphModalButton.propTypes = {
  onModalHide: PropTypes.func.isRequired,
  lastSoldPrice: PropTypes.number.isRequired,
  productId: PropTypes.number.isRequired,
};

export default PriceGraphModalButton;
