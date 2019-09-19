import React, { PureComponent } from 'react';
import { View, Keyboard, TouchableWithoutFeedback } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { connect } from 'react-redux';
import SettingsCustomNavBar from '../../../../components/Base/NavBars/SettingsCustomNavBar';
import AddressFlow from '../../../../components/AddressFlow';
import ClearHeader from '../../../../components/ClearHeader';
import { Images, Scaled } from '../../../../themes';
import styles from './styles';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

const ADDRESS_PADDING =
  ifIphoneX(Scaled.screen.height * 0.2) || Scaled.screen.height * 0.18;

class SellerRegistrationAddressScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      loading: false,
    };

    this.addedAddress = this.addedAddress.bind(this);
    this.registerAddressRef = this.registerAddressRef.bind(this);
    this.navBarLeftOnPress = this.navBarLeftOnPress.bind(this);
  }

  addedAddress(address) {
    if (this.state.loading) return;
    const { userInformation, accessedFromProfile } = this.props;

    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.VerifyAccountScreen,
        options: {
          popGesture: false,
          bottomTabs: {
            visible: false,
          },
        },
        passProps: {
          accessedFromProfile,
          userInformation,
          address,
        },
      },
    });
  }

  navBarLeftOnPress() {
    this.addAddress
      .getWrappedInstance()
      .animateViews(() => Navigation.pop(this.props.componentId));
  }

  registerAddressRef(ref) {
    this.addAddress = ref;
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={{ flex: 1 }}>
          <View style={styles.container}>
            <ClearHeader topOffset={Scaled.navBarOffset}>
              <SettingsCustomNavBar
                title="Request to Sell"
                isWhite={false}
                topOffset={0}
                leftImage={Images.backArrowIcon}
                onPressLeft={this.navBarLeftOnPress}
              />
            </ClearHeader>
            <View style={styles.spacer} />
            <AddressFlow
              addedAddress={this.addedAddress}
              ref={this.registerAddressRef}
              isSellerRegistration
              sellerRegistrationLoading={this.state.loading}
              marginTop={ADDRESS_PADDING}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

SellerRegistrationAddressScreen.propTypes = {
  userInformation: PropTypes.shape({
    legalName: PropTypes.string.isRequired,
    gender: PropTypes.number.isRequired,
    dateOfBirth: PropTypes.instanceOf(Date).isRequired,
    phoneNumber: PropTypes.string.isRequired,
  }).isRequired,
  uuid: PropTypes.string.isRequired,
  accessedFromProfile: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
});

export default connect(
  mapStateToProps,
  null,
)(SellerRegistrationAddressScreen);
