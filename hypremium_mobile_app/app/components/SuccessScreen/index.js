import React, { Component } from 'react';
import { Text, View, Animated, InteractionManager } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import GreenCheckAnimation from '../../components/Lottie/GreenCheckAnimation';
import styles from './styles';
import WhiteButton from '../Base/Buttons/WhiteButton';
import {
  updatePhotoID,
  updateStripe,
} from '../../redux/User/SellerProfiles/actions';
import { reportError } from '../../lib/utils/ErrorHandling/ErrorHandling';
import { oneButtonAlert, twoButtonAlert } from '../../lib/utils/AlertUtils';
import FullScreenSpinningLoader from '../Lottie/Loaders/FullScreenSpinningLoader';
import { refreshUserInfo } from '../../lib/AmplifyUtils';

const VERIFIED_MESSAGE =
  'You cannot change `legal_entity[ssn_last_4]` via API if an account is verified. Please contact support@stripe.com if you need to change the legal entity information associated with this account.';
const DEFAULT_MESSAGE =
  'Your social has already been verified. If you have any further questions, please contact us.';

class SuccessScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      opacity: new Animated.Value(0),
      loading: true,
    };

    this.fadeInView = this.fadeInView.bind(this);
    this.pop = this.pop.bind(this);
    this.apply = this.apply.bind(this);
    this.presentAlert = this.presentAlert.bind(this);
  }

  componentDidMount() {
    InteractionManager.runAfterInteractions(() => {
      this.fadeInView();
      this.apply();
    });
  }

  fadeInView() {
    Animated.timing(this.state.opacity, {
      toValue: 1,
      duration: 1000,
    }).start();
  }

  async pop() {
    if (this.props.toRoot) {
      await Navigation.popToRoot(this.props.componentId);
    } else {
      await Navigation.pop(this.props.componentId);
    }
  }

  presentAlert(message) {
    if (message === VERIFIED_MESSAGE) {
      oneButtonAlert('', DEFAULT_MESSAGE, {
        text: 'Continue',
        onPress: this.pop,
      });
    } else {
      twoButtonAlert(
        '',
        message,
        {
          text: 'Cancel',
          onPress: this.pop,
        },
        {
          text: 'Retry',
          onPress: this.apply,
        },
      );
    }
  }

  async apply() {
    const {
      dispatch,
      socialSecurity,
      id,
      isFromUpdateScreen,
      userDriverIDContent,
    } = this.props;
    if (isFromUpdateScreen) {
      const { photos } = userDriverIDContent;
      if (photos.front.base64 !== '' || photos.back.base64 !== '') {
        try {
          await dispatch(updatePhotoID(photos, id));
          await this.setState({ loading: false });
        } catch (err) {
          const message = reportError(err);
          this.presentAlert(message);
        }
      }
    } else {
      const sellerObject = {
        legal_entity: {
          SSNLast4: socialSecurity,
        },
      };

      try {
        await dispatch(updateStripe(sellerObject, id));
        await this.setState({ loading: false });
      } catch (err) {
        const message = reportError(err);
        this.presentAlert(message);
      }
    }
  }

  render() {
    if (this.state.loading) {
      return (
        <View style={styles.container}>
          <FullScreenSpinningLoader isVisible={this.state.loading} isLight />
        </View>
      );
    }

    return (
      <Animated.View
        style={[styles.container, { opacity: this.state.opacity }]}
      >
        <View style={styles.contentContainer}>
          <GreenCheckAnimation />
          <Text style={styles.confirmationHeader}>{this.props.header}</Text>
          <Text style={styles.confirmationText}>{this.props.footer}</Text>
        </View>
        <View style={styles.buttonContainer}>
          <WhiteButton text="DONE" onPress={this.pop} />
        </View>
      </Animated.View>
    );
  }
}

SuccessScreen.propTypes = {
  isFromUpdateScreen: PropTypes.bool,
  componentId: PropTypes.string.isRequired,
  header: PropTypes.string,
  footer: PropTypes.string,
  toRoot: PropTypes.bool,
  socialSecurity: PropTypes.string,
  id: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  userDriverIDContent: PropTypes.shape({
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
  }),
};

SuccessScreen.defaultProps = {
  isFromUpdateScreen: false,
  header: 'Success.',
  footer: 'Your photos have been updated, currently pending.',
  toRoot: false,
  userDriverIDContent: {
    photos: {
      front: {
        base64: '',
        photo: '',
      },
      back: PropTypes.shape({
        base64: '',
        photo: '',
      }),
    },
  },
  socialSecurity: '',
};

const mapStateToProps = state => ({
  id: state.user.sellerProfile.id,
});

export default connect(
  mapStateToProps,
  null,
)(SuccessScreen);
