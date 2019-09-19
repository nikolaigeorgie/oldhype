import React, { PureComponent } from 'react';
import { Text, View, TouchableOpacity, Image } from 'react-native';
import { isIphoneX } from 'react-native-iphone-x-helper';
import PropTypes from 'prop-types';
import SimpleLoaderSmall from '../../../Lottie/SimpleLoaderSmall/index';
import { Fonts, Scaled } from '../../../../themes';
import styles from './styles';

class SettingsCustomNavBar extends PureComponent {
  constructor(props) {
    super(props);
    this.renderRightImage = this.renderRightImage.bind(this);
    this.renderRightText = this.renderRightText.bind(this);
  }
  marginTopChecker() {
    if (this.props.inModal) {
      return isIphoneX() ? 45 : 30;
    }
    return this.props.marginTop;
  }

  renderRightText() {
    return (
      <Text
        style={{
          fontSize: 12,
          fontFamily: Fonts.type.light,
          color: '#000',
        }}
        numberOfLines={1}
      >
        {this.props.rightText}
      </Text>
    );
  }

  renderRightImage() {
    return (
      <Image
        resizeMode="contain"
        style={[
          styles.image,
          { tintColor: this.props.isWhite ? '#fff' : '#000' },
        ]}
        source={this.props.rightImage}
      />
    );
  }

  render() {
    return (
      <View
        style={[
          styles.containerView,
          {
            top: this.props.top,
            marginTop: this.marginTopChecker(),
            height: this.props.height,
          },
        ]}
      >
        <View style={styles.imageViewLeft}>
          {this.props.leftImage && (
            <View>
              {this.props.isLoading && (
                <View style={styles.loader}>
                  <SimpleLoaderSmall />
                </View>
              )}

              {!this.props.isLoading && (
                <TouchableOpacity
                  onPress={this.props.onPressLeft}
                  hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
                >
                  <Image
                    resizeMode="contain"
                    style={[
                      styles.image,
                      { tintColor: this.props.isWhite ? '#fff' : '#000' },
                    ]}
                    source={this.props.leftImage}
                  />
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
        <View style={styles.titleContainer}>
          <Text
            numberOfLines={1}
            style={[
              styles.text,
              this.props.isWhite ? styles.white : null,
              {
                fontFamily: this.props.titleFontFamily,
                paddingTop: this.props.textTopPadding,
              },
            ]}
          >
            {this.props.title}
          </Text>
        </View>
        <View style={styles.imageViewRight}>
          <TouchableOpacity
            onPress={this.props.onPressRight}
            hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
          >
            {this.props.rightImage && this.renderRightImage()}
            {this.props.rightText && this.renderRightText()}
            {this.props.rightButton && (
              <View style={[styles.rightButton]}>{this.props.rightButton}</View>
            )}
          </TouchableOpacity>
          {this.props.rightView && (
            <View style={{ flex: 1 }}>{this.props.rightView}</View>
          )}
        </View>
      </View>
    );
  }
}

SettingsCustomNavBar.defaultProps = {
  leftImage: null,
  rightImage: null,
  rightButton: null,
  onPressRight: null,
  onPressLeft: null,
  rightView: null,
  inModal: false,
  rightText: null,
  isLoading: false,
  titleFontFamily: Fonts.type.black,
  textTopPadding: 40,
  top: Scaled.navBarOffset,
  height: 80,
  marginTop: 0,
};

SettingsCustomNavBar.propTypes = {
  title: PropTypes.string.isRequired,
  leftImage: PropTypes.number,
  rightImage: PropTypes.number,
  isWhite: PropTypes.bool.isRequired,
  onPressLeft: PropTypes.func,
  rightButton: PropTypes.node,
  isLoading: PropTypes.bool,
  onPressRight: PropTypes.func,
  inModal: PropTypes.bool,
  rightText: PropTypes.string,
  titleFontFamily: PropTypes.string,
  rightView: PropTypes.node,
  textTopPadding: PropTypes.number,
  height: PropTypes.number,
  top: PropTypes.number,
  marginTop: PropTypes.number,
};

export default SettingsCustomNavBar;
