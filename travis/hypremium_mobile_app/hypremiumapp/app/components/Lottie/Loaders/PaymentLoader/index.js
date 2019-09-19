import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import Animation from 'lottie-react-native';
import paymentAnimation from '../../../../assets/Lottie/PaymentLoader.json';
import styles from './styles';

class PaymentLoader extends Component {
  componentDidMount() {
    this.animation.play();
  }

  render() {
    return (
      <View style={[styles.container, { marginTop: this.props.marginTop }]}>
        <Animation
          ref={animation => {
            this.animation = animation;
          }}
          style={styles.animation}
          source={paymentAnimation}
          loop
        />
      </View>
    );
  }
}

PaymentLoader.propTypes = {
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

PaymentLoader.defaultProps = {
  marginTop: 0,
};

export default PaymentLoader;
