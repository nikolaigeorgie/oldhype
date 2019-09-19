import React, { PureComponent } from 'react';
import { Text, View, Image, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import { Scaled, Colors } from '../../../../themes';
import styles from './styles';

class CustomNavBar extends PureComponent {
  renderTitle() {
    const { title, isHeaderLogo, isWhite } = this.props;

    return (
      <Text
        ellipsizeMode="tail"
        numberOfLines={1}
        style={[
          isHeaderLogo ? styles.logoText : this.props.titleStyle,
          isWhite ? styles.white : null,
        ]}
      >
        {title}
      </Text>
    );
  }
  render() {
    return (
      <View
        style={[
          styles.containerView,
          {
            top: this.props.top,
            marginTop: this.props.marginTop,
            height: this.props.height,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.imageViewLeft}
          onPress={this.props.onPressLeft}
          hitSlop={{ top: 25, bottom: 25, left: 25, right: 25 }}
        >
          {this.props.leftImage && (
            <Image
              resizeMode="contain"
              style={[
                {
                  tintColor: this.props.isWhite ? '#fff' : '#000',
                  height: this.props.leftImageHeight,
                  width: this.props.leftImageWidth,
                },
              ]}
              source={this.props.leftImage}
            />
          )}
          {this.props.leftButton && (
            <View style={styles.leftImage}>{this.props.leftButton}</View>
          )}
        </TouchableOpacity>

        <View
          style={[
            styles.titleContainer,
            { marginTop: this.props.titleMarginTop },
          ]}
        >
          {this.renderTitle()}
        </View>
        <TouchableOpacity
          style={styles.imageViewRight}
          onPress={this.props.onPressRight}
          hitSlop={{ top: 25, bottom: 25, left: 25, right: 25 }}
        >
          {this.props.rightButton && (
            <View style={[styles.image]}>{this.props.rightButton}</View>
          )}

          {this.props.rightImage && (
            <Image
              resizeMode="contain"
              style={[
                styles.image,
                { tintColor: this.props.isWhite ? '#fff' : '#000' },
                this.props.isStripeLogo && { tintColor: Colors.HDarkGray },
              ]}
              source={this.props.rightImage}
            />
          )}
        </TouchableOpacity>
      </View>
    );
  }
}

CustomNavBar.defaultProps = {
  leftImage: null,
  rightImage: null,
  rightButton: null,
  leftButton: null,
  onPressRight: null,
  onPressLeft: null,
  isWhite: false,
  titleMarginTop: 0,
  height: Scaled.screen.width * 0.07,
  marginTop: 0,
  isHeaderLogo: false,
  leftImageHeight: 20,
  leftImageWidth: 20,
  top: Scaled.navBarOffset,
  title: '',
  titleStyle: styles.text,
  isStripeLogo: false,
};

CustomNavBar.propTypes = {
  isStripeLogo: PropTypes.bool,
  title: PropTypes.string,
  leftImage: PropTypes.number,
  rightButton: PropTypes.object,
  leftButton: PropTypes.object,
  isWhite: PropTypes.bool,
  onPressLeft: PropTypes.func,
  onPressRight: PropTypes.func,
  titleMarginTop: PropTypes.number,
  height: PropTypes.number,
  rightImage: PropTypes.number,
  marginTop: PropTypes.number,
  leftImageHeight: PropTypes.number,
  leftImageWidth: PropTypes.number,
  isHeaderLogo: PropTypes.bool,
  top: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  titleStyle: PropTypes.object,
};

export default CustomNavBar;
