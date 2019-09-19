import React, { Component } from 'react';
import { Animated, View, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import WhiteButton from '../../../Buttons/WhiteButton/index';
import styles from './styles';

class TimerModalPrompt extends Component {
  render() {
    return (
      <Animated.View
        style={{
          flex: 1,
          zIndex: 1,
        }}
      >
        <View style={styles.imageContainer}>
          <Image
            source={this.props.image}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.headerText}>{this.props.headerText}</Text>
          <Text style={styles.explanationText}>
            {this.props.explanationText}
          </Text>
        </View>
        <View style={styles.buttonContainer}>
          <WhiteButton
            text="CONFIRM"
            onPress={this.props.confirmPressed}
            isLoading={this.props.confirmIsLoading}
            widthPercentage="70%"
            letterSpacing={2}
          />
          <WhiteButton
            text="VIEW SHIPPING LABEL"
            onPress={this.props.shippingLabelPressed}
            widthPercentage="70%"
            top="10%"
            letterSpacing={2}
            paddingHorizontal={20}
          />
        </View>
        <View style={styles.bottomSpacer} />
      </Animated.View>
    );
  }
}

TimerModalPrompt.propTypes = {
  image: PropTypes.number.isRequired,
  headerText: PropTypes.string.isRequired,
  explanationText: PropTypes.string.isRequired,
  confirmPressed: PropTypes.func.isRequired,
  shippingLabelPressed: PropTypes.func.isRequired,
  confirmIsLoading: PropTypes.bool.isRequired,
};

export default TimerModalPrompt;
