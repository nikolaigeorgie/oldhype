import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import { Navigation } from 'react-native-navigation';
import Intercom from 'react-native-intercom';
import GreenCheckAnimation from '../../../../components/Lottie/GreenCheckAnimation';
import WhiteButton from '../../../../components/Base/Buttons/WhiteButton';
import { refreshUserInfo } from '../../../../lib/AmplifyUtils';
import {
  createSellerProfile,
  setupCustomStripe,
  updatePhotoID,
  updateStripe,
} from '../../../../redux/User/SellerProfiles/actions';
import { updateUserDefaultAddress } from '../../../../redux/User/Data/actions';
import FullScreenSpinningLoader from '../../../../components/Lottie/Loaders/FullScreenSpinningLoader';
import { triggerMediumHapticFeedback } from '../../../../lib/utils/DeviceUtils';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import styles from './styles';
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';

class SellerApplicationConfirmationScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
    };

    this.registerUser = this.registerUser.bind(this);
    this.apply = this.apply.bind(this);
    this.handleRegisteringStripeUser = this.handleRegisteringStripeUser.bind(
      this,
    );
  }

  componentDidMount() {
    this.apply();
  }

  async handleRegisteringStripeUser(sellerProfile, isUpdate = false) {
    const {
      dispatch,
      address,
      userInformation: { dateOfBirth, legalName, phoneNumber },
      socialSecurity,
    } = this.props;

    const [firstName, ...lastName] = legalName.split(' ');
    const stripeInfo = {
      legal_entity: {
        address: {
          city: address.city,
          line1: address.street_address,
          postalCode: `${address.zip}`,
          state: address.state,
        },
        dob: {
          day: dateOfBirth.getDate(),
          month: dateOfBirth.getMonth() + 1,
          year: dateOfBirth.getFullYear(),
        },
        firstName,
        lastName: lastName.join(' '),
        type: 'individual',
        phoneNumber,
      },
    };

    if (socialSecurity !== null) {
      stripeInfo.legal_entity.SSNLast4 = this.props.socialSecurity;
    }

    try {
      if (isUpdate) {
        await dispatch(updateStripe(stripeInfo, sellerProfile.id));
      } else {
        await dispatch(setupCustomStripe(stripeInfo, sellerProfile.id));
      }
    } catch (err) {
      const message = reportError(err);
      if (
        err.message === 'SellerProfile not associated with a Stripe Account' ||
        message === 'SellerProfile not associated with a Stripe Account'
      ) {
        try {
          await dispatch(setupCustomStripe(stripeInfo, sellerProfile.id));
        } catch (e) {
          reportError(e);
          oneButtonAlert(
            'Sorry',
            'Something went wrong. Please try again or contact support.',
            {
              text: 'continue',
              onPress: () => Navigation.pop(this.props.componentId),
            },
          );
        }
      } else {
        try {
          await dispatch(updateStripe(stripeInfo, sellerProfile.id));
        } catch (e) {
          oneButtonAlert(
            'Sorry',
            'Something went wrong. Please try again or contact support.',
            {
              text: 'continue',
              onPress: () => Navigation.pop(this.props.componentId),
            },
          );
        }
      }
    }
  }

  async registerUser() {
    const { accessedFromProfile, dispatch } = this.props;
    await dispatch(refreshUserInfo());
    if (accessedFromProfile) {
      // TODO Delete this function if we can disable swipe back
    }
    Navigation.popToRoot(this.props.componentId);
  }

  async apply() {
    const {
      userInformation,
      dispatch,
      user: { uuid },
      address,
      sellerProfileExists,
    } = this.props;
    const { legalName, gender } = userInformation;

    const sellerObject = {
      user_id: uuid,
      legal_name: legalName,
      address_id: address.id,
      gender,
    };

    try {
      await dispatch(updateUserDefaultAddress(uuid, address.id));
      await dispatch(refreshUserInfo());
      let sellerProfile;
      if (!sellerProfileExists) {
        sellerProfile = await dispatch(createSellerProfile(sellerObject));
      } else {
        ({ sellerProfile } = this.props);
      }

      await Intercom.updateUser({
        custom_attributes: {
          seller_profile_id: sellerProfile.id,
          seller_profile_state: sellerProfile.state,
          seller_address_id: sellerProfile.address_id,
          seller_name: sellerProfile.legal_name,
          seller_phone_number: this.props.userInformation.phoneNumber,
        },
      });

      if (sellerProfileExists) {
        await this.handleRegisteringStripeUser(sellerProfile, true); // true means only update
      } else {
        await this.handleRegisteringStripeUser(sellerProfile, false);
      }

      const { photos } = this.props.userDriverIDContent;
      if (photos.front.base64 !== '' || photos.back.base64 !== '') {
        await dispatch(updatePhotoID(photos, sellerProfile.id));
      }
      await dispatch(refreshUserInfo());

      triggerMediumHapticFeedback();
      this.setState({ loading: false });
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('Sorry', message, {
        text: 'continue',
        onPress: () => Navigation.pop(this.props.componentId),
      });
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
  user: PropTypes.shape({
    uuid: PropTypes.string,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
  address: PropTypes.shape({
    id: PropTypes.number,
    city: PropTypes.string,
    street_address: PropTypes.string,
    zip: PropTypes.string,
    state: PropTypes.string,
  }).isRequired,
  socialSecurity: PropTypes.string,
  userDriverIDContent: PropTypes.shape({
    positionOfID: PropTypes.string.isRequired,
    photos: PropTypes.shape({
      front: PropTypes.shape({
        base64: PropTypes.string,
        photo: PropTypes.string,
      }),
      back: PropTypes.shape({
        base64: PropTypes.string,
        photo: PropTypes.string,
      }),
    }).isRequired,
  }).isRequired,
  sellerProfileExists: PropTypes.bool.isRequired,
  sellerProfile: PropTypes.shape({
    id: PropTypes.number,
    state: PropTypes.string,
  }).isRequired,
};

SellerApplicationConfirmationScreen.defaultProps = {
  socialSecurity: null,
};

const mapStateToProps = state => ({
  user: state.user.data,
  sellerProfile: state.user.sellerProfile,
  sellerProfileExists: state.user.sellerProfile.id !== 0,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(SellerApplicationConfirmationScreen);
