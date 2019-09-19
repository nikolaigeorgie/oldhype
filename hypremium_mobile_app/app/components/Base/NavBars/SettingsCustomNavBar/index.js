import React, { PureComponent } from 'react';
import { Text, View, TouchableOpacity, Image } from 'react-native';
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

  renderTopOffset() {
    if (this.props.isPushingContentDown) {
      return { marginTop: this.props.topOffset };
    }
    return { top: this.props.topOffset };
  }

  render() {
    return (
      <View
        style={[
          styles.containerView,
          {
            height: this.props.height,
          },
          this.renderTopOffset(),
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
          {this.props.accessedFromViewListing ? null : (
            <View>
              <TouchableOpacity
                onPress={this.props.onPressRight}
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
              >
                {this.props.rightImage && this.renderRightImage()}
                {this.props.rightText && this.renderRightText()}
                {this.props.rightButton && (
                  <View style={[styles.rightButton]}>
                    {this.props.rightButton}
                  </View>
                )}
              </TouchableOpacity>
              {this.props.rightView && (
                <View style={{ flex: 1 }}>{this.props.rightView}</View>
              )}
            </View>
          )}
        </View>
      </View>
    );
  }
}

SettingsCustomNavBar.defaultProps = {
  leftImage: null,
  accessedFromViewListing: false,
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
  topOffset: Scaled.navBarOffset,
  isPushingContentDown: false,
  height: 80,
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
  isPushingContentDown: PropTypes.bool,
  topOffset: PropTypes.number,
  accessedFromViewListing: PropTypes.bool,
};

export default SettingsCustomNavBar;
