import React, { PureComponent } from 'react';
import { Text, View, Animated } from 'react-native';
import PropTypes from 'prop-types';
import RedXAnimation from '../../../../Lottie/RedXAnimation';
import styles from './styles';

class OfferErrorView extends PureComponent {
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
          <RedXAnimation />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.headerText}>Error.</Text>
          <Text
            style={styles.explanationText}
            numberOfLines={4}
            adjustsFontSizeToFit
            minimumFontScale={0.4}
          >
            {
              'There was an error with your \n request, and the offer may have \n been already accepted. Please \n close this modal, and try again'
            }
          </Text>
        </View>
        <View style={styles.buttonContainer} />
      </Animated.View>
    );
  }
}

OfferErrorView.propTypes = {
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};

export default OfferErrorView;
