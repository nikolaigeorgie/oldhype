import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import OvalButton from '../OvalButton/index';
import { Images, Scaled } from '../../../../themes';
import styles from './styles';

class OfferOrderBar extends PureComponent {
  render() {
    const {
      onPressLeft,
      onPressRight,
      leftSelected,
      rightSelected,
      marginTop,
      rightText,
      leftText,
      rightImage,
      leftImage,
    } = this.props;
    return (
      <View style={[styles.container, { marginTop }]}>
        <OvalButton
          onPress={onPressLeft}
          text={leftText}
          selected={leftSelected}
          image={leftImage}
          fontSize={Scaled.fontSize.h11}
        />
        <OvalButton
          onPress={onPressRight}
          text={rightText}
          disabled={this.props.disabled}
          selected={rightSelected}
          image={rightImage}
          fontSize={Scaled.fontSize.h11}
        />
      </View>
    );
  }
}

OfferOrderBar.propTypes = {
  leftSelected: PropTypes.bool.isRequired,
  rightSelected: PropTypes.bool.isRequired,
  onPressRight: PropTypes.func.isRequired,
  onPressLeft: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  leftText: PropTypes.string,
  rightText: PropTypes.string,
  rightImage: PropTypes.number,
  leftImage: PropTypes.number,
};

OfferOrderBar.defaultProps = {
  marginTop: '0%',
  leftText: 'OFFER',
  rightText: 'BUY NOW',
  disabled: false,
  rightImage: Images.buyNowIcon,
  leftImage: Images.offerIcon,
};

export default OfferOrderBar;
