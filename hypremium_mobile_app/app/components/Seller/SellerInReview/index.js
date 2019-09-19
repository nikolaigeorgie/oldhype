import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Navigation } from 'react-native-navigation';
import LinearGradient from 'react-native-linear-gradient';
import Intercom from 'react-native-intercom';
import { connect } from 'react-redux';
import SellerSwiperPage from '../../Base/Swiper/SellerSwiper/SellerSwiperPage';
import SellerSwiperButton from '../../Base/Swiper/SellerSwiper/SellerSwiperButton';
import SellerNavBar from '../../Base/NavBars/SellerNavBar';
import { Images, Scaled } from '../../../themes';
import styles from './styles';
import Fixtures from '../../../lib/utils/Fixtures';
import { refreshTokensIfNecessary } from '../../../redux/User/SellerProfiles/actions';

class SellerInReview extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      haveVisited: false,
    };
    this.navBarOnPressLeft = this.navBarOnPressLeft.bind(this);
    this.contactUsPressed = this.contactUsPressed.bind(this);
    Navigation.events().bindComponent(this);
  }

  componentDidMount() {
    this.props.dispatch(refreshTokensIfNecessary());
  }

  componentDidAppear() {
    this.setState({ haveVisited: true });
  }

  navBarOnPressLeft() {
    Navigation.pop(this.props.componentId, {
      passProps: { refreshUser: true },
    });
  }

  contactUsPressed() {
    Intercom.displayConversationsList();
  }

  render() {
    const { isTabView } = this.props;
    const { header, body, animation } = Fixtures.getSellerInReviewInformation();
    const { height } = Scaled.screen;
    return (
      <LinearGradient
        colors={['#222225', '#121213']}
        style={[
          styles.mainContainer,
          {
            paddingBottom: isTabView
              ? ifIphoneX(height * 0.1) || height * 0.08
              : Scaled.screen.height / 100,
          },
        ]}
      >
        <SellerNavBar
          showBackArrow={!isTabView}
          onNavigateBack={this.navBarOnPressLeft}
          rightImage={Images.poweredByStripe}
        />
        <SellerSwiperPage
          animation={animation}
          header={header}
          body={body}
          haveVisited={this.state.haveVisited}
          componentId={this.props.componentId}
        />
        <SellerSwiperButton
          onPress={this.contactUsPressed}
          isHigherPositioned={isTabView}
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
  componentId: PropTypes.string.isRequired,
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
