import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import styles from './styles';
import SellerApply from '../../components/Seller/SellerApply';
import SellerInReview from '../../components/Seller/SellerInReview';
import { trackScreenView } from '../../lib/GoogleAnalytics';
import NewListingsScreen from '../ProfileScreen/NewListingsScreen';
import Fade from '../../components/Base/Fade';
import PaymentDashboardScreen from '../PaymentDashboardScreen';

const LISTING_PAGE = 'listing';
const PAYMENT_DASHBOARD = 'paymentdashboard';

class SellerOnBoardingScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      sellerStatus: props.sellerStatus,
      showNewListings: false,
    };
    this.displayNewScreen = this.displayNewScreen.bind(this);
  }

  static getDerivedStateFromProps(props, state) {
    if (
      state.sellerStatus !== props.sellerStatus &&
      props.sellerStatus !== ''
    ) {
      return {
        sellerStatus: props.sellerStatus,
      };
    }
    return null;
  }

  componentDidMount() {
    trackScreenView('SellerOnBoardingScreen');
  }

  displayNewScreen() {
    this.setState({
      showNewListings: true,
    });
  }

  renderView() {
    if (this.state.sellerStatus === 'approved') {
      if (!this.state.showNewListings) {
        this.displayNewScreen();
      }
      switch (this.props.screen) {
        case LISTING_PAGE:
          return (
            <Fade
              style={styles.fade}
              visible={this.state.showNewListings}
              speed={1000}
            >
              <NewListingsScreen />
            </Fade>
          );
        case PAYMENT_DASHBOARD:
          return (
            <Fade
              style={styles.fade}
              visible={this.state.showNewListings}
              speed={1000}
            >
              <PaymentDashboardScreen />
            </Fade>
          );
        default:
      }
    }

    return this.state.sellerStatus === 'pending' ? (
      <SellerInReview />
    ) : (
      <SellerApply accessedFromProfile />
    );
  }

  render() {
    return <View style={styles.mainContainer}>{this.renderView()}</View>;
  }
}

SellerOnBoardingScreen.propTypes = {
  screen: PropTypes.string.isRequired,
  sellerStatus: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  sellerStatus: state.user.sellerProfile.state,
});

export default connect(
  mapStateToProps,
  null,
)(SellerOnBoardingScreen);
