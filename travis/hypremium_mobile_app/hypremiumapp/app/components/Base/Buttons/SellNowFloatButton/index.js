import React, { Component } from 'react';
import { TouchableOpacity, Image, Animated, Easing } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { Images } from '../../themes';
import styles from './styles';

class SellNowFloatButton extends Component {
  constructor(props) {
    super(props);
    this.state = {
      offsetX: new Animated.Value(0),
    };
  }

  componentDidMount() {
    this.showButton();
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.isVisible !== this.props.isVisible) {
      if (nextProps.isVisible) {
        this.showButton();
      } else {
        this.hideButton();
      }
    }
  }

  showButton() {
    Animated.timing(this.state.offsetX, {
      toValue: -50,
      duration: 200,
      easing: Easing.linear,
    }).start();
  }

  hideButton() {
    Animated.timing(this.state.offsetX, {
      toValue: 50,
      duration: 200,
      easing: Easing.linear,
    }).start();
  }

  render() {
    return (
      <Animated.View
        style={{
          transform: [{ translateX: this.state.offsetX }],
          position: 'absolute',
          bottom: 30,
          right: -10,
          height: 50,
          width: 50,
          opacity: 0.7,
        }}
      >
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={() => NavigationActions.sellAnItem()}
        >
          <Image source={Images.addCircle} style={styles.buttonImage} />
        </TouchableOpacity>
      </Animated.View>
    );
  }
}

export default SellNowFloatButton;
