import React, { PureComponent } from 'react';
import { View, Animated } from 'react-native';
import PropTypes from 'prop-types';
import Animation from 'lottie-react-native';
import lottieLoader from '../../../assets/Lottie/lottie-cart.json';
import styles from './styles';

class ShoppingCartAnimation extends PureComponent {
  constructor(props) {
    super(props);

    this.progress = new Animated.Value(0);
    this.animate = this.animate.bind(this);
  }

  componentDidMount() {
    this.animate();
  }

  animate() {
    Animated.timing(this.progress, {
      fromValue: 0.0,
      toValue: 0.7,
      duration: 1700,
    }).start(() => {
      this.progress.setValue(0.7);
    });
  }

  render() {
    return (
      <View style={styles.parentContainer} resizeMode="contain">
        <View>
          <Animation
            progress={this.progress}
            style={[
              {
                width: this.props.width,
                height: this.props.height,
              },
            ]}
            source={lottieLoader}
            loop
          />
        </View>
      </View>
    );
  }
}

ShoppingCartAnimation.defaultProps = {
  width: 800,
  height: 800,
};

ShoppingCartAnimation.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
};

export default ShoppingCartAnimation;
