import React, { PureComponent } from 'react';
import { Alert, Animated } from 'react-native';
import PropTypes from 'prop-types';
import connect from 'react-redux/es/connect/connect';
import { Navigation } from 'react-native-navigation';
import BillingAddressUpdateScreenView from './Views';
import Scaled from '../../themes/Scaled';
import { updateCard, updateCardInRedux } from '../../redux/User/Data/actions';

class BillingAddressUpdateScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      billingAddress: {
        addressOne: '',
        addressTwo: '',
        state: '',
        city: '',
        zip: '',
        country: '',
      },
      onPressIsLoading: false,
    };
    this.top = new Animated.Value(Scaled.screen.height);
    this.closeLightBox = this.closeLightBox.bind(this);
    this.handleBillingAddressUpdate = this.handleBillingAddressUpdate.bind(
      this,
    );
    this.updateAddressForCard = this.updateAddressForCard.bind(this);
    Navigation.events().bindComponent(this);
  }

  componentDidAppear() {
    Animated.timing(this.top, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  }

  closeLightBox() {
    const CLOSE_ANIMATION_TIME = 300;
    Animated.timing(this.top, {
      toValue: Scaled.screen.height,
      useNativeDriver: true,
    }).start();
    setTimeout(() => {
      this.props.callback(this.state.state);
      Navigation.dismissOverlay(this.props.componentId);
    }, CLOSE_ANIMATION_TIME);
  }

  async updateAddressForCard() {
    const { billingAddress } = this.state;

    this.setState({ onPressIsLoading: true });

    const address = {
      address_1: billingAddress.addressOne,
      address_2: billingAddress.addressTwo,
      address_city: billingAddress.city,
      address_state: billingAddress.state,
      address_zip: billingAddress.zip,
      address_country: billingAddress.country,
    };

    try {
      const { dispatch } = this.props;
      await dispatch(
        updateCard(address, this.props.cardToken, this.props.uuid),
      );
      await dispatch(
        updateCardInRedux(
          address,
          this.props.cardToken,
          this.props.userPaymentSources,
        ),
      );
      this.closeLightBox();
    } catch (error) {
      Alert.alert(
        'Sorry',
        'Something went wrong when adding your card. Please ensure all fields are correct.',
        [{ text: 'OK' }],
      );
    }

    this.setState({ onPressIsLoading: false });
  }

  handleBillingAddressUpdate(billingAddress) {
    this.setState({ billingAddress });
  }

  render() {
    return (
      <BillingAddressUpdateScreenView
        top={this.top}
        closeLightBox={this.closeLightBox}
        inputAccessoryOnPress={this.updateAddressForCard}
        onPressIsLoading={this.state.onPressIsLoading}
        handleBillingAddressUpdate={this.handleBillingAddressUpdate}
      />
    );
  }
}

BillingAddressUpdateScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
  uuid: PropTypes.string.isRequired,
  cardToken: PropTypes.string.isRequired,
  callback: PropTypes.func.isRequired,
  userPaymentSources: PropTypes.arrayOf(
    PropTypes.shape({
      brand: PropTypes.string.isRequired,
      last_four: PropTypes.string.isRequired,
      card_id: PropTypes.string.isRequired,
      expiration_month: PropTypes.number.isRequired,
      expiration_year: PropTypes.number.isRequired,
    }),
  ).isRequired,
};

const mapStateToProps = state => ({
  email: state.user.data.email,
  uuid: state.user.data.uuid,
  userPaymentSources: state.user.data.creditCards.data,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});
export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(BillingAddressUpdateScreen);
