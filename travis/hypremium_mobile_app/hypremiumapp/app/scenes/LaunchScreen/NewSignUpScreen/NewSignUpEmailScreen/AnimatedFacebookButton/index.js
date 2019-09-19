import React, { Component } from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  Image,
  Animated,
  Easing,
} from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../../../themes/Images';
import styles from './styles';

class AnimatedFacebookButton extends Component {
  constructor(props) {
    super(props);
    this.state = {
      width: new Animated.Value(100),
      text: 'Continue with Facebook',
    };
  }

  componentWillReceiveProps(nextProps) {
    this.text(nextProps.facebookView);
  }

  width() {
    return this.props.facebookView ? '100%' : 120;
  }

  text(isFacebookView) {
    const text = isFacebookView ? 'Continue with Facebook' : 'NEXT';
    if (isFacebookView) {
      setTimeout(() => this.setState({ text }), 100);
    } else {
      this.setState({ text });
    }
  }

  textColor() {
    if (this.props.facebookView) {
      return '#eee';
    } else if (this.props.disabled) {
      return '#ccc';
    }

    return '#000';
  }

  toggleWidth() {
    const endWidth = this.props.facebookView ? 100 : 40;

    Animated.timing(this.state.width, {
      toValue: endWidth,
      duration: 200,
      easing: Easing.linear,
    }).start();
  }

  render() {
    this.toggleWidth();
    return (
      <Animated.View
        style={[
          styles.containerView,
          {
            backgroundColor: this.state.width.interpolate({
              inputRange: [40, 100],
              outputRange: ['rgba(255, 255, 255, 1.0)', 'rgba(56,91,158, 1.0)'],
            }),
            width: this.state.width.interpolate({
              inputRange: [40, 100],
              outputRange: ['42%', '100%'],
            }),
            justifyContent: 'center',
            height: this.state.width.interpolate({
              inputRange: [40, 100],
              outputRange: [40, 50],
            }),
            borderRadius: this.state.width.interpolate({
              inputRange: [40, 100],
              outputRange: [8, 12],
            }),
          },
        ]}
      >
        <TouchableOpacity
          onPress={this.props.onPress}
          disabled={this.props.disabled}
          style={[
            styles.touchableArea,
            { paddingHorizontal: this.props.facebookView ? 20 : 40 },
          ]}
          hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
        >
          <Animated.Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.9}
            style={[
              this.props.facebookView ? styles.facebookText : styles.nextText,
              styles.text,
              {
                color: this.textColor(),
              },
            ]}
          >
            {this.state.text}
          </Animated.Text>
          <View style={styles.imageContainer}>
            {this.props.facebookView && (
              <Animated.Image
                source={Images.facebookIcon}
                style={[
                  styles.image,
                  { tintColor: '#fff' },
                  {
                    opacity: this.state.width.interpolate({
                      inputRange: [40, 100],
                      outputRange: [0.0, 1.0],
                    }),
                  },
                ]}
                resizeMode="contain"
              />
            )}
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  }
}

AnimatedFacebookButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  facebookView: PropTypes.bool.isRequired,
  disabled: PropTypes.bool,
};

AnimatedFacebookButton.defaultProps = {
  disabled: false,
};

export default AnimatedFacebookButton;
