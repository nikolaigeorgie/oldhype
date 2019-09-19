import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import Animation from 'lottie-react-native';
import loaderAnimation from '../../../../../assets/Lottie/OrderLoader.json';
import styles from './styles';

class OrderLoader extends PureComponent {
  constructor(props) {
    super(props);
    this.registerAnimationRef = this.registerAnimationRef.bind(this);
  }

  componentDidMount() {
    this.animation.play();
  }

  registerAnimationRef(ref) {
    this.animation = ref;
  }

  render() {
    return (
      <View style={[styles.wrapper, { top: this.props.marginTop }]}>
        <View style={[styles.container]}>
          <View style={styles.animationContainer}>
            <Animation
              ref={this.registerAnimationRef}
              style={styles.animation}
              source={loaderAnimation}
              loop
            />
          </View>
        </View>
      </View>
    );
  }
}

OrderLoader.propTypes = {
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

OrderLoader.defaultProps = {
  marginTop: 0,
};

export default OrderLoader;
