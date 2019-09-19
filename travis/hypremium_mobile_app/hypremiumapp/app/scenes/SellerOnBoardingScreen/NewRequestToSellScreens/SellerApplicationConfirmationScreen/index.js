import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import GreenCheckAnimation from '../../../../components/Lottie/GreenCheckAnimation';
import WhiteButton from '../../../../components/Base/Buttons/WhiteButton';
import { refreshUserInfo } from '../../../../lib/AmplifyUtils';
import {
  createSellerProfile,
  setupCustomStripe,
} from '../../../../redux/User/SellerProfiles/actions';
import { updateUserDefaultAddress } from '../../../../redux/User/Data/actions';
import FullScreenSpinningLoader from '../../../../components/Lottie/Loaders/FullScreenSpinningLoader';
import { triggerMediumHapticFeedback } from '../../../../lib/utils/DeviceUtils';
import { reportError } from '../../../../redux/Errors/actions';
import styles from './styles';

class SellerApplicationConfirmationScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
    };

    this.registerUser = this.registerUser.bind(this);
    this.apply = this.apply.bind(this);
  }

  componentDidMount() {
    this.apply();
  }

  async registerUser() {
    const { accessedFromProfile, dispatch } = this.props;
    await dispatch(refreshUserInfo());
    if (accessedFromProfile) {
      return NavigationActions.popTo('profile');
    }
    return NavigationActions.popTo('listingFunnel');
  }

  async apply() {
    const { userInformation, dispatch, uuid, address } = this.props;
    const { legalName, dateOfBirth, phoneNumber, gender } = userInformation;

    const sellerObject = {
      user_id: uuid,
      legal_name: legalName,
      address_id: address.id,
      gender,
    };

    try {
      await dispatch(updateUserDefaultAddress(uuid, address.id));
      const sellerProfile = await dispatch(createSellerProfile(sellerObject));

      const tosAcceptance = {
        ip: '1.0.0.127', // TODO: make return real IP address
        date: Math.floor(Date.now() / 1000),
      };

      const [firstName, ...lastName] = legalName.split(' ');

      const legalAddress = {
        city: address.city,
        line1: address.street_address,
        postalCode: `${address.zip}`,
        state: address.state,
      };

      const dob = dateOfBirth;
      const legalDob = {
        day: dob.getDate(),
        month: dob.getMonth() + 1,
        year: dob.getFullYear(),
      };

      const stripeInfo = {
        legal_entity: {
          address: legalAddress,
          dob: legalDob,
          firstName,
          lastName: lastName.join(' '),
          type: 'individual',
          phoneNumber,
        },
        tosAcceptance,
      };

      await dispatch(setupCustomStripe(stripeInfo, sellerProfile.id));
      await dispatch(refreshUserInfo());
      triggerMediumHapticFeedback();
      this.setState({ loading: false });
    } catch (err) {
      NavigationActions.pop();
      await dispatch(reportError(err));
    }
  }

  render() {
    return this.state.loading ? (
      <View style={styles.container}>
        <FullScreenSpinningLoader isVisible={this.state.loading} isLight />
      </View>
    ) : (
      <View style={styles.container}>
        <View style={styles.contentContainer}>
          <GreenCheckAnimation />
          <Text style={styles.confirmationHeader}>Thank You.</Text>
          <Text style={styles.confirmationText}>
            We are reviewing your application. If approved, you will be notified
            and can start selling immediately.
          </Text>
        </View>
        <View style={styles.buttonContainer}>
          <WhiteButton text="CONTINUE" onPress={this.registerUser} />
        </View>
      </View>
    );
  }
}

SellerApplicationConfirmationScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  accessedFromProfile: PropTypes.bool.isRequired,
  userInformation: PropTypes.shape({
    legalName: PropTypes.string.isRequired,
    gender: PropTypes.number.isRequired,
    dateOfBirth: PropTypes.instanceOf(Date).isRequired,
    phoneNumber: PropTypes.string.isRequired,
  }).isRequired,
  uuid: PropTypes.string.isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(SellerApplicationConfirmationScreen);
