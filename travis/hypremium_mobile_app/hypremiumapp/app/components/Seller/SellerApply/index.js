import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { refreshUser } from '../../../lib/UserApi';
import SellerSwiperButton from '../../Base/Swiper/SellerSwiper/SellerSwiperButton';
import SellerNavBar from '../../Base/NavBars/SellerNavBar';
import SellerSwiper from '../../Base/Swiper/SellerSwiper';
import Fixtures from '../../../lib/utils/Fixtures';
import { Images, Scaled } from '../../../themes';
import styles from './styles';

class SellerApply extends PureComponent {
  constructor(props) {
    super(props);

    this.applyNowPressed = this.applyNowPressed.bind(this);
    this.navBarLeftOnPress = this.navBarLeftOnPress.bind(this);
  }

  applyNowPressed() {
    const { accessedFromProfile } = this.props;
    NavigationActions.requestToSell({ accessedFromProfile });
  }

  navBarLeftOnPress() {
    const { dispatch } = this.props;
    NavigationActions.pop({ refreshUser: true });
    refreshUser(dispatch);
  }

  render() {
    const { isTabView } = this.props;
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
          onNavigateBack={this.navBarLeftOnPress}
          rightImage={Images.poweredByStripe}
        />
        <SellerSwiper pages={Fixtures.getSellerSignUpInformation()} />
        <SellerSwiperButton
          onPress={this.applyNowPressed}
          hasTabBar={isTabView}
          buttonText="Apply Now"
        />
      </LinearGradient>
    );
  }
}

SellerApply.propTypes = {
  isTabView: PropTypes.bool,
  dispatch: PropTypes.func.isRequired,
  accessedFromProfile: PropTypes.bool,
};

SellerApply.defaultProps = {
  isTabView: false,
  accessedFromProfile: false,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(SellerApply);
