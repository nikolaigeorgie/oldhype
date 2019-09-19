import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import FavoriteAnimation from '../../components/Lottie/FavoriteAnimation';
import ShareAnimation from '../../components/Lottie/ShareAnimation';
import styles from './styles';

class PinAndShareButton extends PureComponent {
  render() {
    const { shareIsHidden, favoriteIsHidden } = this.props;
    return (
      <View style={[styles.iconContainer, this.props.style]}>
        {!favoriteIsHidden && (
          <FavoriteAnimation
            productID={this.props.productID}
            productName={this.props.productName}
            animationComplete={this.props.animationComplete}
            animationHit={this.props.animationHit}
          />
        )}
        {!shareIsHidden && (
          <ShareAnimation
            isDark={this.props.isDark}
            productName={this.props.productName}
          />
        )}
      </View>
    );
  }
}

PinAndShareButton.propTypes = {
  productID: PropTypes.number.isRequired,
  productName: PropTypes.string.isRequired,
  style: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.objectOf(PropTypes.number),
  ]),
  shareIsHidden: PropTypes.bool,
  favoriteIsHidden: PropTypes.bool,
  animationComplete: PropTypes.func,
  animationHit: PropTypes.func,
  isDark: PropTypes.bool,
};

PinAndShareButton.defaultProps = {
  style: 0,
  shareIsHidden: false,
  favoriteIsHidden: false,
  animationComplete: () => null,
  animationHit: () => null,
  isDark: true,
};

export default PinAndShareButton;
