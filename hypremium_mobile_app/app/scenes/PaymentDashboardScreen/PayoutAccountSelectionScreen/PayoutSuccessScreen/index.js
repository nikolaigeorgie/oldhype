import React, { Component } from 'react';
import { Text, View, Animated } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import styles from './styles';
import WhiteButton from '../../../../components/Base/Buttons/WhiteButton';
import SuccessAnimation from '../../../../components/Lottie/GreenCheckAnimation';

class PayoutSuccessScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      opacity: new Animated.Value(0),
    };
  }

  componentDidMount() {
    this.fadeInView();
  }

  fadeInView() {
    Animated.timing(this.state.opacity, {
      toValue: 1,
      duration: 1000,
    }).start();
  }

  render() {
    return (
      <Animated.View
        style={[styles.containerView, { opacity: this.state.opacity }]}
      >
        <View style={styles.textContainer}>
          <SuccessAnimation style={styles.check} />
          <Text style={styles.successHeader}>Success.</Text>
          <View style={styles.amountApprovalContainer}>
            <Text style={styles.amountApproval}>
              Your payout of ${this.props.amount}
            </Text>
            <Text style={styles.amountApproval}> has been approved.</Text>
          </View>
          <Text style={styles.footer}>
            It will appear in your account shortly
          </Text>
        </View>
        <View style={styles.buttonContainer}>
          <WhiteButton
            onPress={() => {
              Navigation.popToRoot(this.props.componentId);
            }}
            text="DONE"
          />
        </View>
        <View style={styles.paddingBottomView} />
      </Animated.View>
    );
  }
}

PayoutSuccessScreen.propTypes = {
  amount: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default PayoutSuccessScreen;
