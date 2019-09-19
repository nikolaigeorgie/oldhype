import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import SimpleLoaderSmall from '../../../Lottie/SimpleLoaderSmall/index';

class WhiteButton extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        style={[
          styles.containerView,
          this.props.isBig ? styles.bigContainer : styles.smallContainer,
          { paddingHorizontal: this.props.paddingHorizontal },
          {
            width: this.props.widthPercentage,
            top: this.props.top,
          },
          this.props.isLogo && { width: '50%', height: '25%' },
        ]}
        onPress={this.props.onPress}
        disabled={this.props.disabled}
      >
        <View style={styles.textContainer}>
          {this.props.leftImage > 0 && (
            <Image
              source={this.props.leftImage}
              style={[
                styles.image,
                this.props.disabled && { tintColor: 'rgba(0, 0, 0, 0.3)' },
              ]}
            />
          )}
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.5}
            style={[
              this.props.isBig ? styles.bigText : styles.smallText,
              {
                color: this.props.disabled ? 'rgba(0, 0, 0, 0.3)' : '#000',
                opacity: !this.props.isLoading ? 1 : 0,
                letterSpacing: this.props.letterSpacing,
              },
            ]}
          >
            {this.props.text}
          </Text>
          {this.props.rightImage > 0 && (
            <Image
              source={this.props.rightImage}
              style={[
                styles.image,
                this.props.disabled && { tintColor: 'rgba(0, 0, 0, 0.3)' },
              ]}
            />
          )}
        </View>
        {this.props.isLoading && <SimpleLoaderSmall />}
      </TouchableOpacity>
    );
  }
}

WhiteButton.propTypes = {
  text: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  isBig: PropTypes.bool,
  disabled: PropTypes.bool,
  isLoading: PropTypes.bool,
  rightImage: PropTypes.number,
  leftImage: PropTypes.number,
  widthPercentage: PropTypes.string,
  paddingHorizontal: PropTypes.number,
  letterSpacing: PropTypes.number,
  isLogo: PropTypes.bool,
  top: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

WhiteButton.defaultProps = {
  isBig: false,
  isLogo: false,
  disabled: false,
  isLoading: false,
  rightImage: -1,
  leftImage: -1,
  widthPercentage: 'auto',
  paddingHorizontal: 40,
  letterSpacing: 1.0,
  top: 0,
};

export default WhiteButton;
