import React, { PureComponent } from 'react';
import { Navigation } from 'react-native-navigation';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import styles from './styles';
import SellerApply from '../../components/Seller/SellerApply';
import SellerInReview from '../../components/Seller/SellerInReview';
import { trackScreenView } from '../../lib/GoogleAnalytics';
import ProfileListingsScreen from '../ProfileScreen/ProfileListingsScreen';
import Fade from '../../components/Base/Fade';
import SellerDashboardScreen from '../SellerDashboardScreen';
import Colors from '../../themes/Colors';

const LISTING_PAGE = 'listing';
const PAYMENT_DASHBOARD = 'paymentdashboard';

class SellerOnBoardingScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      sellerStatus: props.sellerStatus,
      showNewListings: false,
    };
    Navigation.events().bindComponent(this);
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
    if (state.showNewListings === false && props.sellerStatus === 'approved') {
      return {
        showNewListings: true,
      };
    }
    return null;
  }

  componentDidMount() {
    trackScreenView('SellerOnBoardingScreen');
  }

  componentDidAppear() {
    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.white,
      },
    });
  }

  renderView() {
    if (this.state.sellerStatus === 'approved') {
      switch (this.props.screen) {
        case LISTING_PAGE:
          return (
            <Fade
              style={styles.fade}
              visible={this.state.showNewListings}
              speed={1000}
            >
              <ProfileListingsScreen componentId={this.props.componentId} />
            </Fade>
          );
        case PAYMENT_DASHBOARD:
          return (
            <Fade
              style={styles.fade}
              visible={this.state.showNewListings}
              speed={1000}
            >
              <SellerDashboardScreen
                componentId={this.props.componentId}
                isTabView={this.props.isTabView}
              />
            </Fade>
          );
        default:
      }
    }

    return this.state.sellerStatus === 'pending' ? (
      <SellerInReview
        componentId={this.props.componentId}
        isTabView={this.props.isTabView}
      />
    ) : (
      <SellerApply
        componentId={this.props.componentId}
        isTabView={this.props.isTabView}
        accessedFromProfile
      />
    );
  }

  render() {
    return <View style={styles.mainContainer}>{this.renderView()}</View>;
  }
}

SellerOnBoardingScreen.propTypes = {
  screen: PropTypes.string.isRequired,
  sellerStatus: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
  isTabView: PropTypes.bool,
};

SellerOnBoardingScreen.defaultProps = {
  isTabView: true,
};

const mapStateToProps = state => ({
  sellerStatus: state.user.sellerProfile.state,
});

export default connect(
  mapStateToProps,
  null,
)(SellerOnBoardingScreen);
