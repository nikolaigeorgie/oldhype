import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import ShareAnimation from '../../../../components/Lottie/ShareAnimation';

class ShareButton extends PureComponent {
  render() {
    return (
      <View style={{ ...this.props.customContainerStyle }}>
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
  customContainerStyle: PropTypes.shape({
    marginLeft: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }),
};

ShareButton.defaultProps = {
  isDark: false,
  customContainerStyle: {},
};

export default ShareButton;
