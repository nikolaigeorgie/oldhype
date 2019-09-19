import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View, Image, Dimensions } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

const { width } = Dimensions.get('window');

class WideButtonWithImage extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        style={[
          styles.containerView,
          {
            backgroundColor: this.props.bgColor,
            height: this.props.height,
            borderRadius: this.props.borderRadius,
          },
        ]}
        onPress={this.props.onPress}
        disabled={this.props.isDisabled}
      >
        <Text
          style={[
            styles.text,
            {
              color: this.props.textColor,
              fontWeight: this.props.fontWeight,
              fontSize: this.props.fontSize,
            },
          ]}
        >
          {this.props.text}
        </Text>
        <View style={[styles.imageContainer, { right: this.props.imageRight }]}>
          <Image
            source={this.props.rightImage}
            style={[
              styles.image,
              {
                tintColor: this.props.imageTintColor,
                width: this.props.imageWidth,
                height: this.props.bigImage ? 50 : width * 0.05,
              },
            ]}
            resizeMode="contain"
          />
        </View>
      </TouchableOpacity>
    );
  }
}

WideButtonWithImage.propTypes = {
  bgColor: PropTypes.string,
  textColor: PropTypes.string,
  text: PropTypes.string.isRequired,
  rightImage: PropTypes.number.isRequired,
  imageTintColor: PropTypes.string,
  onPress: PropTypes.func.isRequired,
  height: PropTypes.number,
  imageWidth: PropTypes.number,
  imageRight: PropTypes.number,
  fontSize: PropTypes.number,
  fontWeight: PropTypes.string,
  isDisabled: PropTypes.bool,
  bigImage: PropTypes.bool,
  borderRadius: PropTypes.number,
};

WideButtonWithImage.defaultProps = {
  textColor: 'rgba(0, 0, 0, 1.0)',
  imageTintColor: 'rgba(0, 0, 0, 1.0)',
  bgColor: '#fff',
  height: 50,
  imageWidth: 25,
  imageRight: 40,
  fontSize: 14,
  isDisabled: false,
  bigImage: false,
  fontWeight: '400',
  borderRadius: 12,
};

export default WideButtonWithImage;
