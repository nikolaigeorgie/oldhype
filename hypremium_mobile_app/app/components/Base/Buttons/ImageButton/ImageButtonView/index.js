import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Image, View } from 'react-native';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader';

class ImageButtonView extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        onPress={this.props.onPress}
        hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
      >
        {!this.props.loading && (
          <Image
            resizeMode="contain"
            source={this.props.image}
            style={this.props.style}
          />
        )}
        {this.props.loading && (
          <View
            style={[
              this.props.style,
              {
                alignSelf: 'center',
                alignItems: 'center',
              },
            ]}
          >
            <SpinningCircleLoader isDark />
          </View>
        )}
      </TouchableOpacity>
    );
  }
}

ImageButtonView.propTypes = {
  onPress: PropTypes.func.isRequired,
  image: PropTypes.number.isRequired,
  loading: PropTypes.bool,
  style: PropTypes.objectOf(
    PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  ).isRequired,
};

ImageButtonView.defaultProps = {
  loading: false,
};

export default ImageButtonView;
