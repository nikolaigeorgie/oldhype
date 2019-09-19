import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import ShareAnimation from '../../../../components/Lottie/ShareAnimation';

class ShareButton extends PureComponent {
  render() {
    return (
      <View>
        <ShareAnimation
          productName={this.props.productName}
          isDark={this.props.isDark}
          isShareButton
        />
      </View>
    );
  }
}

ShareButton.propTypes = {
  productName: PropTypes.string.isRequired,
  isDark: PropTypes.bool,
};

ShareButton.defaultProps = {
  isDark: false,
};

export default ShareButton;
