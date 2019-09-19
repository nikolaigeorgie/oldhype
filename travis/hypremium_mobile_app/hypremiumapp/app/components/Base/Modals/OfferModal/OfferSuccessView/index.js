import React, { PureComponent } from 'react';
import { Text, View, Animated } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import GreenCheckAnimation from '../../../../Lottie/GreenCheckAnimation';
import WhiteButton from '../../../Buttons/WhiteButton';

class OfferSuccessView extends PureComponent {
  render() {
    return (
      <Animated.View
        style={[
          styles.container,
          {
            opacity: this.props.opacity,
          },
        ]}
      >
        <View style={styles.imageContainer}>
          <GreenCheckAnimation />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.headerText}>Confirmed.</Text>
          <Text style={styles.explanationText}>
            {'You have 48 hours to confirm \n shipment of your item.'}
          </Text>
        </View>
        <View style={styles.buttonContainer}>
          <WhiteButton
            text="VIEW LISTING"
            // TODO TRANSITION TO VIEW LISTING
            // onPress={this.props.onPress}
          />
        </View>
      </Animated.View>
    );
  }
}

OfferSuccessView.propTypes = {
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};

export default OfferSuccessView;
