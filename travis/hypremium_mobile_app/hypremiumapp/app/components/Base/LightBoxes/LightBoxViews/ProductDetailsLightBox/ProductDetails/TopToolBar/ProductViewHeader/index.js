import React, { Component } from 'react';
import { TouchableOpacity, View, Image } from 'react-native';
import * as Animatable from 'react-native-animatable';
import LinearGradient from 'react-native-linear-gradient';
import PropTypes from 'prop-types';
import { Images, Scaled } from '../../../../../../../../themes/';
import styles from './styles';

const DARK_GRADIENT = [
  'rgba(0,0,0, 0)',
  'rgba(0,0,0, 0)',
  'rgba(0,0,0, 0)',
  'rgba(0,0,0, 0)',
  'rgba(0,0,0, 0)',
];

const WHITE_GRADIENT = [
  'rgba(255,255,255, 1)',
  'rgba(255,255,255, 1)',
  'rgba(255,255,255, 1)',
  'rgba(255,255,255, 0.8)',
  'rgba(255,255,255, 0)',
];

class ProductViewHeader extends Component {
  render() {
    const { isDark, isProductView } = this.props;
    return (
      <Animatable.View
        ref={this.props.registerRef}
        style={{ opacity: this.props.animatableOpacity }}
        duration={500}
        useNativeDriver
      >
        <LinearGradient
          colors={isDark ? WHITE_GRADIENT : DARK_GRADIENT}
          style={[
            styles.linearGradient,
            { height: isProductView ? 0 : Scaled.screen.width * 0.35 },
          ]}
        />
        <View style={styles.header}>
          <View style={styles.navElement}>
            <TouchableOpacity
              style={styles.closeButton}
              hitSlop={{ top: 40, bottom: 40, left: 40, right: 40 }}
              onPress={this.props.onPress}
            >
              <Image
                source={Images.backArrowIcon}
                style={[
                  styles.closeImage,
                  { tintColor: isDark ? 'black' : 'white' },
                ]}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.centerLogo}>{this.props.centerImage}</View>
          <View style={styles.navElement}>
            <View style={styles.pinShare}>{this.props.children}</View>
          </View>
        </View>
      </Animatable.View>
    );
  }
}

ProductViewHeader.propTypes = {
  onPress: PropTypes.func.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  centerImage: PropTypes.node.isRequired,
  animatableOpacity: PropTypes.number.isRequired,
  registerRef: PropTypes.func.isRequired,
  isDark: PropTypes.bool,
  isProductView: PropTypes.bool,
};

ProductViewHeader.defaultProps = {
  isDark: true,
  isProductView: false,
};

export default ProductViewHeader;
