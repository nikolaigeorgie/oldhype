import React, { Component } from 'react';
import { Animated, TouchableOpacity, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../../themes';
import styles from './styles';

const TENSION = 15;
const FRICTION = 7;

class FloatingFilterButtonView extends Component {
  constructor(props) {
    super(props);

    this.offsetX = new Animated.Value(props.buttonIsVisible ? 1 : 0);

    this.hideButton = this.hideButton.bind(this);
    this.showButton = this.showButton.bind(this);
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.buttonIsVisible !== this.props.buttonIsVisible) {
      if (nextProps.buttonIsVisible) {
        this.showButton();
      } else {
        this.hideButton();
      }
    }
  }

  showButton() {
    // eslint-disable-next-line
    if (this.offsetX._value === 1) return;
    Animated.spring(this.offsetX, {
      toValue: 1,
      tension: TENSION,
      friction: FRICTION,
    }).start();
  }

  hideButton() {
    // eslint-disable-next-line
    if (this.offsetX._value === 0) return;
    Animated.spring(this.offsetX, {
      toValue: 0,
      tension: TENSION,
      friction: FRICTION,
    }).start();
  }

  renderButtonContent() {
    if (this.props.filterCount === 0) {
      return (
        <Image
          style={styles.filterImage}
          source={Images.filterIconDotsFilled}
          resizeMode="contain"
        />
      );
    }
    return <Text style={styles.countText}>{this.props.filterCount}</Text>;
  }

  render() {
    return (
      <Animated.View
        style={[
          styles.mainContainer,
          {
            bottom: this.props.bottomOffset,
            right: this.offsetX.interpolate({
              inputRange: [0, 1],
              outputRange: [
                -this.props.rightOffset * 2,
                this.props.rightOffset,
              ],
            }),
          },
        ]}
      >
        <TouchableOpacity
          onPress={this.props.onPress}
          style={styles.touchableContainer}
        >
          {this.renderButtonContent()}
        </TouchableOpacity>
      </Animated.View>
    );
  }
}

FloatingFilterButtonView.propTypes = {
  buttonIsVisible: PropTypes.bool.isRequired,
  onPress: PropTypes.func.isRequired,
  filterCount: PropTypes.number.isRequired,
  bottomOffset: PropTypes.number.isRequired,
  rightOffset: PropTypes.number.isRequired,
};

export default FloatingFilterButtonView;
