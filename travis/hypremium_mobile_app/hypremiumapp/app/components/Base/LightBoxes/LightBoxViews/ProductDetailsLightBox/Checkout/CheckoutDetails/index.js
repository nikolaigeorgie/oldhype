import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Alert } from 'react-native';
import { connect } from 'react-redux';
import stripe from 'tipsi-stripe';
import CheckoutInfoItem from '../../../../../../CheckoutInfoItem/index';
import BorderedButton from '../../../../../Buttons/BorderedButton/index';
import BottomPanel from '../../../../../Modals/BottomPanel/index';
import AddressFlow from '../../../../../../AddressFlow/index';
import AddPaymentModal from '../../../../../Modals/AddPaymentModal/index';
import OrderConfirmed from '../../../../../../../scenes/OrderConfirmed/index';
import AppConfig from '../../../../../../../config/AppConfig';
import { createOrder } from '../../../../../../../redux/Shipping/Orders/actions';
import { createNewInboundShipment } from '../../../../../../../redux/Shipping/InboundShipments/actions';
import OrderDetailsScreen from '../../../../../../../scenes/ProfileScreen/ProfileOrdersScreen/OrderDetailsScreen/index';
import { reportError } from '../../../../../../../redux/Errors/actions';
import { createNewOffer } from '../../../../../../../redux/Inventory/Offers/actions';
import { createNewOutboundShipment } from '../../../../../../../redux/Shipping/OutboundShipments/actions';
import Fade from '../../../../../Fade/index';
import styles from './styles';

const showErrorModal = () =>
  Alert.alert('Form Incomplete', 'Please complete the checkout form', [
    { text: 'OK' },
  ]);

class CheckoutDetails extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedAddress: null,
      lastFour: '',
      creditBrand: '',
      stripeCardId: null,
      showPaymentFormModal: false,
      showAddAddressModal: false,
      orderStatusIsVisible: false,
      order: {},
      loading: false,
      showAddressList: false,
    };

    stripe.setOptions({
      publishableKey: AppConfig.stripeKey,
      merchantId: AppConfig.merchantId,
    });

    this.togglePaymentModalVisibility = this.togglePaymentModalVisibility.bind(
      this,
    );
    this.toggleAddAddress = this.toggleAddAddress.bind(this);
    this.handleButtonPress = this.handleButtonPress.bind(this);
    this.toggleAddressList = this.toggleAddressList.bind(this);
    this.addressSelected = this.addressSelected.bind(this);
    this.closeOrderDetails = this.closeOrderDetails.bind(this);
    this.toggleCheckoutModal = this.toggleCheckoutModal.bind(this);
  }

  componentDidMount() {
    this.setupDefaultAddress();
    this.setupDefaultPayment();
  }

  componentWillUnmount() {
    this.setState({
      showPaymentFormModal: false,
      showAddAddressModal: false,
    });
  }

  setupDefaultAddress() {
    const { addresses, defaultAddress } = this.props;
    if (addresses.length === 0) return;
    addresses.filter(address => defaultAddress !== address.id);
    this.addressSelected(addresses[0]);
  }

  setupDefaultPayment() {
    const { userPaymentSources } = this.props;
    if (this.props.userPaymentSources.length === 0) return;
    const defaultPayment = userPaymentSources.filter(card => card.is_default);
    const { card_id: cardId, last_four: lastFour, brand } = defaultPayment[0];

    this.paymentSelected(cardId, lastFour, brand);
  }

  paymentLabel() {
    return this.state.stripeCardId != null
      ? `${this.state.creditBrand} ${this.state.lastFour}`
      : '';
  }

  paymentStatus() {
    return this.state.stripeCardId != null ? (
      <View />
    ) : (
      <View style={styles.textFieldButton}>
        <Text style={styles.fieldButtonText}>Add Payment Info</Text>
        <Text style={styles.plusIcon}>+</Text>
      </View>
    );
  }

  addressLabel() {
    return this.state.selectedAddress ? this.state.selectedAddress.label : '';
  }

  addressStatus() {
    return this.state.selectedAddress ? (
      <View />
    ) : (
      <View style={styles.textFieldButton}>
        <Text style={styles.fieldButtonText}>Add Shipping Info</Text>
        <Text style={styles.plusIcon}>+</Text>
      </View>
    );
  }

  async offerSubmitPressed() {
    if (this.state.loading) return;
    if (!this.state.selectedAddress || !this.state.stripeCardId) {
      showErrorModal();
      return;
    }
    this.setState({ loading: true });
    this.props.toggleNavbar();

    try {
      const {
        selectedAddress: { id: addressID },
      } = this.state;
      const { listing, product, uuid, dispatch, price } = this.props;

      const offerParams = {
        product_id: product.id,
        size: listing.size,
        user_id: uuid,
        charge_amount: price * 100,
        card_id: this.state.stripeCardId,
        address_id: addressID,
      };

      await dispatch(createNewOffer(offerParams));
      this.props.presentOrderConfirmed(0);
      this.setState({ loading: false });
      this.props.toggleNavbar();
    } catch (err) {
      await this.props.dispatch(reportError(err.message));
      this.props.toggleNavbar();
      this.setState({ loading: false });
    }
  }

  async purchaseProduct() {
    if (this.state.loading) return;
    if (!this.state.selectedAddress || !this.state.stripeCardId) {
      showErrorModal();
      return;
    }
    this.setState({ loading: true });
    this.props.toggleNavbar();

    const {
      selectedAddress: { id: addressID },
    } = this.state;
    const { listing, uuid, dispatch } = this.props;
    const { id: listingID, asking_price: askingPrice } = listing;

    try {
      // race condition flow
      const orderObject = {
        user_id: uuid,
        charge_amount: askingPrice * 100,
        card_id: this.state.stripeCardId,
        listing_id: listingID,
      };

      // TODO check for lowest price,
      //
      // if the same, create order
      // if not the same, prompt user for higher price
      // if sold out prompt user if they wanna be notified/offer

      const order = await dispatch(createOrder(orderObject));
      await Promise.all([
        dispatch(
          createNewInboundShipment({
            order_id: order.id,
            address_id: addressID,
            height: 1,
            width: 1,
            weight: 1,
            length: 1,
          }),
        ),

        dispatch(
          createNewOutboundShipment({
            order_id: order.id,
            address_id: addressID,
            height: 1,
            width: 1,
            weight: 1,
            length: 1,
          }),
        ),
      ]);

      const createdOrder = {
        ...this.props.listing,
        product: { ...this.props.product },
        ...order,
        listing: { ...this.props.listing, product: { ...this.props.product } },
      };

      this.setState({
        order: createdOrder,
        loading: false,
      });
      this.props.toggleNavbar();
      this.props.presentOrderConfirmed(order.order_number);
    } catch (err) {
      await dispatch(reportError(err.message));
      this.props.toggleNavbar();
      this.setState({ loading: false });
    }
  }

  paymentSelected(source, lastFour, creditBrand) {
    this.setState({
      stripeCardId: source,
      lastFour,
      creditBrand,
      showPaymentFormModal: false,
    });
  }

  addressSelected(address) {
    this.setState({
      showAddAddressModal: false,
      selectedAddress: address,
    });
  }

  togglePaymentModalVisibility() {
    if (this.state.loading) return;
    this.setState({ showPaymentFormModal: !this.state.showPaymentFormModal });
  }

  toggleCheckoutModal() {
    this.setState({
      showPaymentFormModal: false,
      showAddAddressModal: false,
    });
  }

  toggleAddAddress() {
    if (this.state.loading) return;
    this.setState({
      showAddAddressModal: !this.state.showAddAddressModal,
    });
  }

  confirmedButtonOnPress() {
    if (this.props.offerSelected) {
      return; // TODO: Transition to contact support
    }
    return this.setState({ orderStatusIsVisible: true });
  }

  handleButtonPress() {
    const { isOrderConfirmed, offerSelected } = this.props;

    if (isOrderConfirmed) {
      this.confirmedButtonOnPress();
    } else if (offerSelected) {
      this.offerSubmitPressed();
    } else {
      this.purchaseProduct();
    }
  }

  toggleAddressList() {
    this.setState({ showAddressList: !this.state.showAddressList });
  }

  closeOrderDetails() {
    this.setState({
      orderStatusIsVisible: false,
    });
  }

  renderAddressList() {
    return (
      <Fade visible={this.state.showAddressList} speed={600}>
        <AddressFlow
          toggleAddAddress={this.toggleAddAddress}
          addedAddress={this.addressSelected}
          isPaymentCheckout
        />
      </Fade>
    );
  }

  renderModals() {
    return (
      <View>
        <BottomPanel
          modalVisibility={this.state.showAddAddressModal}
          modalHeight="85%"
          closeModal={this.toggleAddAddress}
          swipeDirection="left"
          onModalShow={this.toggleAddressList}
          onModalHide={this.toggleAddressList}
        >
          {this.renderAddressList()}
        </BottomPanel>
        <AddPaymentModal
          showPaymentFormModal={this.state.showPaymentFormModal}
          closeModal={this.togglePaymentModalVisibility}
          selectCard={(source, lastFour, brand) =>
            this.paymentSelected(source, lastFour, brand)
          }
        />
        <BottomPanel
          disableSwipes
          modalVisibility={this.state.orderStatusIsVisible}
          modalHeight="100%"
          closeModal={this.closeOrderDetails}
        >
          <OrderDetailsScreen
            closeModal={this.closeOrderDetails}
            data={this.state.order}
          />
        </BottomPanel>
      </View>
    );
  }

  renderCheckout() {
    const { price } = this.props;
    return (
      <View>
        <CheckoutInfoItem
          headerTitle="Ship to"
          onPress={this.toggleAddAddress}
          statusHeader={this.addressLabel()}
          status={this.addressStatus()}
        />
        <CheckoutInfoItem
          headerTitle="Pay with"
          onPress={this.togglePaymentModalVisibility}
          statusHeader={this.paymentLabel()}
          status={this.paymentStatus()}
        />
        <View style={styles.formFieldsHorizontal}>
          <View style={styles.column}>
            <Text
              style={styles.totalText}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              numberOfLines={1}
            >
              Total Cost
            </Text>
            <Text
              style={styles.shippingIncluded}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              numberOfLines={1}
            >
              Shipping Included
            </Text>
          </View>
          <Text style={styles.price} numberOfLines={1}>
            ${price}
          </Text>
        </View>
      </View>
    );
  }

  renderReceipt() {
    return (
      <OrderConfirmed
        product={this.props.product}
        toggleCheckoutModal={this.toggleCheckoutModal}
        isOrderConfirmed={this.props.isOrderConfirmed}
        cardStatus={this.paymentLabel()}
        creditBrand={this.state.creditBrand}
        offerSelected={this.props.offerSelected}
      />
    );
  }

  renderConfirmationText() {
    return this.props.offerSelected ? 'CONTACT SUPPORT' : 'VIEW ORDER STATUS';
  }

  renderBorderedButtonTitle() {
    const { isOrderConfirmed, offerSelected } = this.props;
    if (isOrderConfirmed) {
      return this.renderConfirmationText();
    } else if (offerSelected) {
      return 'CONFIRM OFFER';
    }

    return 'CONFIRM PURCHASE';
  }

  renderBorderedButton() {
    const { isOrderConfirmed } = this.props;
    return (
      <BorderedButton
        isLoading={this.state.loading}
        buttonStyle={
          isOrderConfirmed
            ? styles.orderStatusButton
            : styles.confirmPurchaseButton
        }
        textStyle={styles.textStyle}
        title={this.renderBorderedButtonTitle()}
        onPress={this.handleButtonPress}
      />
    );
  }

  render() {
    const { showCheckout, isOrderConfirmed } = this.props;

    return (
      <View>
        {showCheckout && (
          <View style={[styles.confirmedOrderContainer]}>
            {isOrderConfirmed ? this.renderReceipt() : this.renderCheckout()}
            {this.renderModals()}
            {this.renderBorderedButton()}
          </View>
        )}
      </View>
    );
  }
}

CheckoutDetails.propTypes = {
  showCheckout: PropTypes.bool.isRequired,
  isOrderConfirmed: PropTypes.bool.isRequired,
  presentOrderConfirmed: PropTypes.func.isRequired,
  listing: PropTypes.shape({
    name: PropTypes.string,
    size: PropTypes.string,
    asking_price: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    id: PropTypes.number,
  }),
  product: PropTypes.shape({
    photos: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  offerSelected: PropTypes.bool.isRequired,
  price: PropTypes.string.isRequired,
  defaultAddress: PropTypes.number.isRequired,
  addresses: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
    }),
  ).isRequired,
  userPaymentSources: PropTypes.arrayOf(
    PropTypes.shape({
      card_id: PropTypes.string,
      brand: PropTypes.string,
      last_four: PropTypes.string,
    }),
  ).isRequired,
  toggleNavbar: PropTypes.func.isRequired,
};

CheckoutDetails.defaultProps = {
  listing: {
    name: '',
    size: '',
    asking_price: 0,
    id: 0,
  },
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
  defaultAddress: state.user.data.defaultAddress,
  addresses: state.shipping.addresses.data.results,
  userPaymentSources: state.user.data.creditCards.data,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(CheckoutDetails);
