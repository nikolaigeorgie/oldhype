import React, { PureComponent } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import GreenCheckAnimation from '../../../../components/Lottie/GreenCheckAnimation';

class SuccessfulListingBlurb extends PureComponent {
  textToShow() {
    if (this.props.isOffer) {
      return 'Congratulations.';
    }

    return 'Your listing has been submitted and is now live.';
  }

  render() {
    return (
      <View style={styles.container}>
        <GreenCheckAnimation />
        <Text style={styles.text}>{this.textToShow()}</Text>
        {this.props.isOffer && (
          <Text style={styles.description}>
            You have accepted an offer and your listing has been sold. Please
            make sure to ship it within 48 hours, otherwise a 15% fee will
            apply.
          </Text>
        )}
      </View>
    );
  }
}

SuccessfulListingBlurb.propTypes = {
  isOffer: PropTypes.bool.isRequired,
};

export default SuccessfulListingBlurb;
