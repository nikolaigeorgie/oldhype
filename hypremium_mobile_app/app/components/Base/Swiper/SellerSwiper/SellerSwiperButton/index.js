import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import SellerSwiperButtonView from './Views';

class SellerSwiperButton extends PureComponent {
  render() {
    return <SellerSwiperButtonView {...this.props} />;
  }
}

SellerSwiperButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  isHigherPositioned: PropTypes.bool.isRequired,
  buttonText: PropTypes.string.isRequired,
};

export default SellerSwiperButton;
