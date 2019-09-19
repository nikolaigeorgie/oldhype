import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { connect } from 'react-redux';
import * as Animatable from 'react-native-animatable';
import { Navigation } from 'react-native-navigation';
import OnBoardingTemplateScreen from '../OnBoardingTemplateScreen';
import BottomPanel from '../../../../components/Base/Modals/BottomPanel';
import Images from '../../../../themes/Images';
import styles from './styles';
import { identifyCreditCard } from '../../../../lib/utils/CreditCardIdentification';
import WideButtonWithImage from '../../../../components/Base/Buttons/WideButtonWithImage';
import { updateOnboardingState } from '../../../../lib/AmplifyUtils';
import AddressFlow from '../../../../components/AddressFlow';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';
import { Scaled } from '../../../../themes';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import Colors from '../../../../themes/Colors';

const { height, width } = Scaled.screen;
const ADDRESS_PADDING = width * 0.12;

class OnBoardingPaymentAndAddress extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      addressModalIsVisible: false,
      fullAddress: null,
      addressToDisplay: 'Add Default Address',
      lastFourDigits: 'Add Payment Method',
      creditCardImage: Images.cardIcon,
      loading: false,
    };
    this.nextPressed = this.nextPressed.bind(this);
    this.updateUserAddress = this.updateUserAddress.bind(this);
    this.closeModal = this.closeModal.bind(this);
    this.updateUserCardInfo = this.updateUserCardInfo.bind(this);
    this.showModals = this.showModals.bind(this);
    this.skipPressed = this.skipPressed.bind(this);
    this.registerContainerRef = this.registerContainerRef.bind(this);
    this.showCreditCardOverlay = this.showCreditCardOverlay.bind(this);
  }

  componentDidMount() {
    trackScreenView('onBoardingPaymentAndAddressScreen');
    this.container.fadeIn();
  }

  registerContainerRef(ref) {
    this.container = ref;
  }

  showModals(modal) {
    this.setState({ [modal]: true });
  }

  closeModal(modal) {
    this.setState({ [modal]: false });
  }

  updateUserAddress(address) {
    const fullAddress = address;
    const addressToDisplay = address.street_address;

    this.setState({
      addressModalIsVisible: false,
      fullAddress,
      addressToDisplay,
    });
  }

  updateUserCardInfo(lastFour, firstTwo) {
    const lastFourDigits = `Card Ending in ${lastFour}`;
    const creditCardImage = identifyCreditCard(firstTwo);
    this.setState({ lastFourDigits, creditCardImage });
  }

  async nextPressed() {
    if (this.state.loading) return;
    await this.setState({ loading: true });
    await updateOnboardingState('ONBOARDING_COMPLETED');
    await this.setState({ loading: false });
    Navigation.setStackRoot(this.props.componentId, {
      component: {
        name: Routes.OnBoardingWelcomeScreen,
      },
    });
  }

  async skipPressed() {
    await updateOnboardingState('ONBOARDING_COMPLETED');
    Navigation.setStackRoot(this.props.componentId, {
      component: {
        name: Routes.OnBoardingWelcomeScreen,
      },
    });
  }

  showCreditCardOverlay() {
    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.transparent,
      },
    });
    Navigation.showOverlay({
      component: {
        name: Routes.WalletScreen,
        passProps: {
          callbackForSignUp: this.updateUserCardInfo,
        },
        options: {
          overlay: {
            interceptTouchOutside: true,
          },
        },
      },
    });
  }

  renderAddressModal() {
    return (
      <BottomPanel
        modalVisibility={this.state.addressModalIsVisible}
        modalHeight="85%"
        closeModal={() => this.closeModal('addressModalIsVisible')}
      >
        <AddressFlow
          addedAddress={this.updateUserAddress}
          isOnBoarding
          isPaymentCheckout
          userInformation={{
            userId: '',
            legalName: this.props.user.data.fullName,
            gender: '',
            dateOfBirth: new Date(),
            phoneNumber: '',
          }}
          searchMarginTop={ADDRESS_PADDING}
        />
      </BottomPanel>
    );
  }

  render() {
    return (
      <Animatable.View
        style={styles.container}
        ref={this.registerContainerRef}
        useNativeDriver
      >
        <OnBoardingTemplateScreen
          subHeader="Make Checking Out Faster"
          navBarText="PAYMENT / ADDRESS"
          skipVisible={
            this.state.fullAddress === null &&
            this.state.lastFourDigits === 'Add Payment Method'
          }
          onPressNext={this.nextPressed}
          onPressSkip={this.skipPressed}
          showBackArrow={false}
          disabled={
            this.state.fullAddress === null &&
            this.state.lastFourDigits === 'Add Payment Method'
          }
        >
          <View style={styles.buttonContainer}>
            <View style={styles.button}>
              <WideButtonWithImage
                text={this.state.addressToDisplay}
                rightImage={Images.houseIcon}
                onPress={() => this.showModals('addressModalIsVisible')}
                textColor={
                  this.state.fullAddress ? '#000' : 'rgba(122, 122, 122, 0.8)'
                }
                height={height * 0.09}
                imageRight={width * 0.15}
                imageWidth={width * 0.1}
                fontWeight="500"
                fontSize={width * 0.041}
                isDisabled={this.state.fullAddress !== null}
              />
            </View>
            <View style={styles.button}>
              <WideButtonWithImage
                text={this.state.lastFourDigits}
                rightImage={this.state.creditCardImage}
                onPress={this.showCreditCardOverlay}
                textColor={
                  this.state.lastFourDigits === 'Add Payment Method'
                    ? 'rgba(122, 122, 122, 0.8)'
                    : '#000'
                }
                imageTintColor={null}
                height={height * 0.09}
                imageRight={width * 0.15}
                imageWidth={width * 0.1}
                fontWeight="500"
                fontSize={width * 0.041}
              />
            </View>
          </View>
        </OnBoardingTemplateScreen>
        {this.renderAddressModal()}
      </Animatable.View>
    );
  }
}

const mapStateToProps = state => ({
  user: state.user,
});

OnBoardingPaymentAndAddress.propTypes = {
  componentId: PropTypes.string.isRequired,
  user: PropTypes.shape({
    data: PropTypes.shape({
      uuid: PropTypes.string,
      username: PropTypes.string,
      fullName: PropTypes.string,
      email: PropTypes.string,
    }),
  }).isRequired,
};

export default connect(
  mapStateToProps,
  null,
)(OnBoardingPaymentAndAddress);
