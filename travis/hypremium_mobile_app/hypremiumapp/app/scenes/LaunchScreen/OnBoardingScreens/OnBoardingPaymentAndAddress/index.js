import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Dimensions } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import OnBoardingTemplateScreen from '../OnBoardingTemplateScreen';
import BottomPanel from '../../../../components/Base/Modals/BottomPanel';
import Images from '../../../../themes/Images';
import styles from './styles';
import { identifyCreditCard } from '../../../../lib/utils/CreditCardIdentification';
import WideButtonWithImage from '../../../../components/Base/Buttons/WideButtonWithImage';
import { updateOnboardingState } from '../../../../lib/AmplifyUtils';
import AddressFlow from '../../../../components/AddressFlow';
import AddNewCard from '../../../../components/Base/Modals/AddPaymentModal/AddNewCard';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';

const { height, width } = Dimensions.get('window');

class OnBoardingPaymentAndAddress extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      addressModalIsVisible: false,
      paymentModalIsVisible: false,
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
  }

  componentDidMount() {
    trackScreenView('onBoardingPaymentAndAddressScreen');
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
    this.closeModal('paymentModalIsVisible');
  }

  async nextPressed() {
    if (this.state.loading) return;
    await this.setState({ loading: true });
    await updateOnboardingState('ONBOARDING_COMPLETED');
    await this.setState({ loading: false });
    NavigationActions.onBoardingWelcomeScreen();
  }

  async skipPressed() {
    await updateOnboardingState('ONBOARDING_COMPLETED');
    NavigationActions.onBoardingWelcomeScreen();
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
            legalName: this.props.fullName,
            gender: '',
            dateOfBirth: new Date(),
            phoneNumber: '',
          }}
        />
      </BottomPanel>
    );
  }

  renderCreditCardModal() {
    return (
      <BottomPanel
        modalVisibility={this.state.paymentModalIsVisible}
        modalHeight="85%"
        closeModal={() => this.closeModal('paymentModalIsVisible')}
      >
        <AddNewCard
          animateBackToAPaymentList={() =>
            this.closeModal('paymentModalIsVisible')
          }
          onPressSubmit={this.updateUserCardInfo}
        />
      </BottomPanel>
    );
  }

  render() {
    return (
      <View style={styles.containerView}>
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
                text={this.state.lastFourDigits}
                rightImage={this.state.creditCardImage}
                onPress={() => this.showModals('paymentModalIsVisible')}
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
          </View>
        </OnBoardingTemplateScreen>
        {this.renderAddressModal()}
        {this.renderCreditCardModal()}
      </View>
    );
  }
}

const mapStateToProps = state => ({
  fullName: state.user.data.fullName,
});

OnBoardingPaymentAndAddress.propTypes = {
  fullName: PropTypes.string.isRequired,
};

export default connect(
  mapStateToProps,
  undefined,
)(OnBoardingPaymentAndAddress);
