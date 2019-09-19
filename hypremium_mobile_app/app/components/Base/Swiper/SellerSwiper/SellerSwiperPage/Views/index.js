import React, { PureComponent } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import SafariView from 'react-native-safari-view';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import SellerRegistrationAnimation from '../../../../../Lottie/SellerRegistrationAnimation';
import SellerInReviewAnimation from '../../../../../Lottie/SellerInReviewAnimation';
import styles from './styles';
import Routes from '../../../../../../navigation/NavigationRouter/RouteActions/Routes';

const renderDisclaimerText = (stripeWebView, serviceAgreement) => (
  <View style={styles.disclaimerTextView}>
    <View style={styles.disclaimerFlexView}>
      <Text adjustsFontSizeToFit style={styles.pageDisclaimer}>
        By registering your payment info, you agree to our
      </Text>
    </View>
    <View style={styles.disclaimerFlexView}>
      <TouchableOpacity onPress={serviceAgreement}>
        <Text
          adjustsFontSizeToFit
          style={[styles.pageDisclaimer, styles.underline]}
        >
          services agreement{' '}
        </Text>
      </TouchableOpacity>
      <Text style={styles.pageDisclaimer}> and the </Text>
      <TouchableOpacity onPress={stripeWebView}>
        <Text style={[styles.pageDisclaimer, styles.underline]}>
          Stripe Connected Account Agreement.
        </Text>
      </TouchableOpacity>
    </View>
  </View>
);

class SellerSwiperPageView extends PureComponent {
  static toggleStripeAgreement() {
    SafariView.isAvailable().then(
      SafariView.show({
        url: 'https://stripe.com/us/connect-account/legal',
      }),
    );
  }

  static toggleServiceAgreement() {
    Navigation.showModal({
      stack: {
        children: [
          {
            component: {
              name: Routes.PrivacyPolicy,
              passProps: {
                isModal: true,
              },
            },
          },
        ],
      },
    });
  }

  render() {
    const {
      animation,
      header,
      body,
      showDisclaimer,
      swiperIndex,
      haveVisited,
    } = this.props;

    return (
      <View style={styles.pageContainer}>
        <View style={styles.spacer} />
        <View style={styles.pageAnimationContainer}>
          {animation === 3 ? (
            <SellerInReviewAnimation haveVisited={haveVisited} />
          ) : (
            <SellerRegistrationAnimation
              pageNumber={animation}
              swiperIndex={swiperIndex}
              haveVisited={haveVisited}
            />
          )}
        </View>
        <View style={styles.pageTextContainer}>
          <Text style={styles.pageHeader}>{header}</Text>
          <Text style={styles.pageBody}>{body}</Text>
        </View>
        <View style={styles.pageDisclaimerContainer}>
          {showDisclaimer &&
            renderDisclaimerText(
              SellerSwiperPageView.toggleStripeAgreement,
              SellerSwiperPageView.toggleServiceAgreement,
            )}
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
  haveVisited: PropTypes.bool.isRequired,
};

export default SellerSwiperPageView;
