import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import LinearGradient from 'react-native-linear-gradient';
import { connect } from 'react-redux';
import SellerSwiperPage from '../../Base/Swiper/SellerSwiper/SellerSwiperPage';
import SellerSwiperButton from '../../Base/Swiper/SellerSwiper/SellerSwiperButton';
import SellerNavBar from '../../Base/NavBars/SellerNavBar';
import { Images, Scaled } from '../../../themes';
import styles from './styles';
import Fixtures from '../../../lib/utils/Fixtures';
import {
  refreshTokensIfNecessary,
  updateSellerProfile,
} from '../../../redux/User/SellerProfiles/actions';
import { refreshSellerInfo } from '../../../lib/AmplifyUtils';

const contactUsPressed = () => NavigationActions.contactScreen();

class SellerInReview extends PureComponent {
  constructor(props) {
    super(props);
    this.navBarOnPressLeft = this.navBarOnPressLeft.bind(this);
    this.handleRefresh = this.handleRefresh.bind(this);
  }

  componentDidMount() {
    this.props.dispatch(refreshTokensIfNecessary(this.handleRefresh));
  }

  async componentDidUpdate(prevProps) {
    if (
      (prevProps.sellerStatus === 'pending' || !prevProps.sellerStatus) &&
      this.props.sellerStatus === 'approved'
    ) {
      await this.props.dispatch(
        refreshTokensIfNecessary(this.handleTokenRefresh),
      );
    }
  }

  async handleRefresh() {
    const { id } = this.props;
    await Promise.all([
      this.props.dispatch(updateSellerProfile(id, true)),
      this.props.dispatch(refreshSellerInfo()),
    ]);
  }

  navBarOnPressLeft() {
    NavigationActions.pop({ refreshUser: true });
  }

  render() {
    const { isTabView } = this.props;
    const { header, body, animation } = Fixtures.getSellerInReviewInformation();

    return (
      <LinearGradient
        colors={['#222225', '#121213']}
        style={[
          styles.mainContainer,
          {
            paddingBottom: isTabView
              ? ifIphoneX(80) || Scaled.screen.height * 0.08
              : Scaled.screen.height / 100,
          },
        ]}
      >
        <SellerNavBar
          showBackArrow={!isTabView}
          onNavigateBack={this.navBarOnPressLeft}
          rightImage={Images.poweredByStripe}
        />
        <SellerSwiperPage animation={animation} header={header} body={body} />
        <SellerSwiperButton
          onPress={contactUsPressed}
          hasTabBar={isTabView}
          buttonText="Contact Support"
        />
      </LinearGradient>
    );
  }
}

SellerInReview.propTypes = {
  isTabView: PropTypes.bool,
  dispatch: PropTypes.func.isRequired,
  id: PropTypes.number.isRequired,
  sellerStatus: PropTypes.string.isRequired,
};

SellerInReview.defaultProps = {
  isTabView: false,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

const mapStateToProps = state => ({
  sellerStatus: state.user.sellerProfile.state,
  id: state.user.sellerProfile.id,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(SellerInReview);
