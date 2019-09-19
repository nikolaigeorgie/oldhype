import React, { PureComponent } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import SellerRegistrationAnimation from '../../../../../Lottie/SellerRegistrationAnimation';
import SellerInReviewAnimation from '../../../../../Lottie/SellerInReviewAnimation';
import styles from './styles';

const renderDisclaimerText = () => (
  <Text style={styles.pageDisclaimer}>
    By registering your payment info, you agree to our
    {'\n'}
    <Text style={styles.underline}>services agreement </Text>
    and the{' '}
    <Text style={styles.underline}>Stripe Connected Account Agreement</Text>.
  </Text>
);

class SellerSwiperPageView extends PureComponent {
  render() {
    const { animation, header, body, showDisclaimer, swiperIndex } = this.props;

    return (
      <View style={styles.pageContainer}>
        <View style={styles.spacer} />
        <View style={styles.pageAnimationContainer}>
          {animation === 3 ? (
            <SellerInReviewAnimation />
          ) : (
            <SellerRegistrationAnimation
              pageNumber={animation}
              swiperIndex={swiperIndex}
            />
          )}
        </View>
        <View style={styles.pageTextContainer}>
          <Text style={styles.pageHeader}>{header}</Text>
          <Text style={styles.pageBody}>{body}</Text>
        </View>
        <View style={styles.pageDisclaimerContainer}>
          {showDisclaimer && renderDisclaimerText()}
        </View>
      </View>
    );
  }
}

SellerSwiperPageView.propTypes = {
  animation: PropTypes.number.isRequired,
  header: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  showDisclaimer: PropTypes.bool.isRequired,
  swiperIndex: PropTypes.number.isRequired,
};

export default SellerSwiperPageView;
