import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import { Navigation } from 'react-native-navigation';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { refreshUser } from '../../../lib/UserApi';
import SellerSwiperButton from '../../Base/Swiper/SellerSwiper/SellerSwiperButton';
import SellerNavBar from '../../Base/NavBars/SellerNavBar';
import SellerSwiper from '../../Base/Swiper/SellerSwiper';
import Fixtures from '../../../lib/utils/Fixtures';
import { Images, Scaled } from '../../../themes';
import styles from './styles';
import Routes from '../../../navigation/NavigationRouter/RouteActions/Routes';

const NORMAL_BOTTOM_PADDING =
  ifIphoneX(Scaled.screen.width * 0.02) || Scaled.screen.height * 0.03;
const TAB_BAR_BOTTOM_PADDING = 0;

class SellerApply extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      haveVisited: false,
    };

    this.applyNowPressed = this.applyNowPressed.bind(this);
    this.navBarLeftOnPress = this.navBarLeftOnPress.bind(this);
    Navigation.events().bindComponent(this);
  }

  componentDidAppear() {
    this.setState({ haveVisited: true });
  }

  applyNowPressed() {
    const { accessedFromProfile } = this.props;
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.SellerRegistrationInformation,
        passProps: { accessedFromProfile, isTabView: false },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  navBarLeftOnPress() {
    const { dispatch } = this.props;
    Navigation.pop(this.props.componentId, {
      passProps: { refreshUser: true },
    }).then(() => {
      refreshUser(dispatch);
    });
  }

  render() {
    const { isTabView } = this.props;
    const { height, width } = Scaled.screen;
    return (
      <LinearGradient
        colors={['#222225', '#121213']}
        style={[
          styles.mainContainer,
          {
            height: isTabView
              ? ifIphoneX(height * 0.9) || width * 1.66
              : height * 1,
            paddingBottom: isTabView
              ? TAB_BAR_BOTTOM_PADDING
              : NORMAL_BOTTOM_PADDING,
          },
        ]}
      >
        <SellerNavBar
          showBackArrow={!this.props.isTabView}
          onNavigateBack={this.navBarLeftOnPress}
          rightImage={Images.poweredByStripe}
        />
        <SellerSwiper
          pages={Fixtures.getSellerSignUpInformation()}
          haveVisited={this.state.haveVisited}
        />
        <SellerSwiperButton
          onPress={this.applyNowPressed}
          buttonText="Apply Now"
          isHigherPositioned={!isTabView}
        />
      </LinearGradient>
    );
  }
}

SellerApply.propTypes = {
  dispatch: PropTypes.func.isRequired,
  accessedFromProfile: PropTypes.bool,
  componentId: PropTypes.string.isRequired,
  isTabView: PropTypes.bool,
};

SellerApply.defaultProps = {
  accessedFromProfile: false,
  isTabView: false,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(SellerApply);
