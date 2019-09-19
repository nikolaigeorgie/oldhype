import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
  View,
  Animated,
  TouchableWithoutFeedback,
  Text,
  Keyboard,
  Alert,
  Image,
  TouchableOpacity,
} from 'react-native';
import stripe from 'tipsi-stripe';
import { connect } from 'react-redux';
import { Images, Scaled } from '../../../../../themes/index';
import styles from './styles';
import AppConfig from '../../../../../config/AppConfig';
import {
  addCard,
  refreshCreditCards,
} from '../../../../../redux/User/Data/actions';
import { reportError } from '../../../../../lib/utils/ErrorHandling/ErrorHandling';
import {
  addPayoutMethod,
  refreshPayoutOptions,
} from '../../../../../redux/User/SellerProfiles/actions';
import PaymentCard from '../../../ListItems/PaymentCard/index';
import WhiteButton from '../../../Buttons/WhiteButton';
import { isAmexCard } from '../../../../../lib/utils/CreditCardIdentification';
import CreditCardForm from '../../../Forms/CreditCardForm';

class AddNewCard extends Component {
  constructor(props) {
    super(props);

    this.state = {
      submitDisabled: true,
      lastFourDigits: null,
      firstTwoDigits: null,
      loading: false,
      userEntry: {
        cvc: '',
        expYear: 0,
        expMonth: 0,
        number: '',
      },
      showPayoutError: false,
    };

    stripe.setOptions({
      publishableKey: AppConfig.publishableKey,
      merchantId: AppConfig.merchantId,
    });

    this.handleFieldParamsChange = this.handleFieldParamsChange.bind(this);
    this.submitPressed = this.submitPressed.bind(this);
    this.addCreditCard = this.addCreditCard.bind(this);
  }

  async addCreditCard(params) {
    Keyboard.dismiss();
    const {
      dispatch,
      uuid,
      email,
      fullName,
      isSellerPayout,
      sellerProfileID,
    } = this.props;

    this.setState({
      submitDisabled: false,
      lastFourDigits: params.number.slice(-4),
      firstTwoDigits: params.number.slice(0, 2),
      loading: true,
    });

    const paramsWithName = { ...params };
    paramsWithName.name = fullName;
    paramsWithName.currency = 'usd';

    try {
      // this is either for adding a buyer card, or a seller payout option
      const token = await stripe.createTokenWithCard(paramsWithName);
      await dispatch(
        isSellerPayout
          ? addPayoutMethod(sellerProfileID, token.tokenId)
          : addCard(email, token.tokenId, uuid),
      );
      await dispatch(
        isSellerPayout
          ? refreshPayoutOptions(sellerProfileID)
          : refreshCreditCards(uuid),
      );

      this.setState({ loading: false });
      this.props.onPressSubmit(
        this.state.lastFourDigits,
        this.state.firstTwoDigits,
      );
    } catch (err) {
      this.setState({ loading: false });
      const message = reportError(err);
      Alert.alert('Sorry', message);
      this.setState({ submitDisabled: true, lastFourDigits: '' });
      reportError(err);
      if (isSellerPayout) {
        this.setState({ showPayoutError: true });
      }
    }
  }

  async handleFieldParamsChange(valid, params) {
    this.setState({ userEntry: params, showPayoutError: false });
    if (valid) {
      const firstTwoDigits = params.number.slice(0, 2);
      if (
        (isAmexCard(firstTwoDigits) && params.cvc.length === 4) ||
        !isAmexCard(firstTwoDigits)
      ) {
        await this.addCreditCard(params);
      }
    } else {
      this.setState({ submitDisabled: true, lastFourDigits: '' });
    }
  }

  submitPressed() {
    if (this.props.isSellerPayout && !this.state.showPayoutError) {
      this.props.onPressSubmit(
        this.state.lastFourDigits,
        this.state.firstTwoDigits,
      );
    }
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <Animated.View
          style={[
            {
              left: this.props.offset,
              zIndex: 1,
            },
            styles.container,
          ]}
        >
          <View style={styles.footer}>
            {this.props.animateBackToAPaymentList && (
              <TouchableOpacity onPress={this.props.animateBackToAPaymentList}>
                <Image
                  source={Images.backArrowIcon}
                  resizeMode="contain"
                  style={styles.backArrowIcon}
                />
              </TouchableOpacity>
            )}
            <PaymentCard
              brand="Visa"
              lastFour=""
              cardToken=""
              fullName={
                this.props.isSellerPayout
                  ? this.props.fullName
                  : this.state.userEntry.fullName
              }
              expMonth={this.state.userEntry.expMonth}
              expYear={this.state.userEntry.expYear}
              onPress={null}
              number={this.state.userEntry.number}
              isPlaceholder
              top={Scaled.screen.width * 0.08}
            />
            <View>
              <CreditCardForm
                handleFieldParamsChange={this.handleFieldParamsChange}
                isSellerPayout // TODO remove this once we update logic in CreditCardList not to use AddNewCard
              />
            </View>
            {this.state.showPayoutError && (
              <View style={styles.errorTextContainer}>
                <Text style={styles.errorText}>
                  There was an error with your card. Please make sure it is a
                  debit card.
                </Text>
              </View>
            )}
          </View>
          <View style={styles.doneButtonStyle}>
            <WhiteButton
              text="DONE"
              onPress={this.submitPressed}
              disabled={this.state.submitDisabled || this.state.showPayoutError}
              isLoading={this.state.loading}
            />
          </View>
        </Animated.View>
      </TouchableWithoutFeedback>
    );
  }
}

AddNewCard.propTypes = {
  offset: PropTypes.shape({
    value: PropTypes.number,
  }),
  animateBackToAPaymentList: PropTypes.func,
  onPressSubmit: PropTypes.func.isRequired,
  fullName: PropTypes.string.isRequired,
  uuid: PropTypes.string.isRequired,
  isSellerPayout: PropTypes.bool,
  sellerProfileID: PropTypes.number,
};

AddNewCard.defaultProps = {
  offset: new Animated.Value(0),
  animateBackToAPaymentList: null,
  isSellerPayout: false,
  sellerProfileID: -1,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
  sellerProfileID: state.user.sellerProfile.id,
  email: state.user.data.email,
  fullName: state.user.data.fullName,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(AddNewCard);
