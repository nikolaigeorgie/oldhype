import React, { PureComponent } from 'react';
import { TouchableOpacity, Share, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import Scaled from '../../../themes/Scaled';

class ShareAnimation extends PureComponent {
  constructor(props) {
    super(props);
    this.toggleShare = this.toggleShare.bind(this);
  }

  toggleShare() {
    Share.share(
      {
        url: 'https://itunes.apple.com/us/app/hypremium/id1233398263?mt=8',
        message: `View the ${this.props.productName.toUpperCase()} now on Hypremium.`,
        subject: `${this.props.productName.toUpperCase()}`,
      },
      {
        // android
        dialogTitle: `View the ${this.props.productName.toUpperCase()} now on Hypremium.`,
      },
    );
  }

  render() {
    const { isDark, isShareButton } = this.props;
    return (
      <TouchableOpacity
        style={[styles.container, isShareButton && styles.shareButton]}
        onPress={this.toggleShare}
        hitSlop={{
          top: Scaled.screen.height * 0.03,
          bottom: Scaled.screen.height * 0.03,
          left: Scaled.screen.height * 0.008,
          right: Scaled.screen.height * 0.03,
        }}
      >
        <Text style={[styles.animation, { color: isDark ? 'black' : 'white' }]}>
          •••
        </Text>
      </TouchableOpacity>
    );
  }
}

ShareAnimation.propTypes = {
  productName: PropTypes.string.isRequired,
  isDark: PropTypes.bool,
  isShareButton: PropTypes.bool,
};

ShareAnimation.defaultProps = {
  isDark: true,
  isShareButton: false,
};

export default ShareAnimation;
