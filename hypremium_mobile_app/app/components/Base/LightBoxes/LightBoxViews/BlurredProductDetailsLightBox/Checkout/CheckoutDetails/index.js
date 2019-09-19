import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Alert } from 'react-native';
import { connect } from 'react-redux';
import { Answers } from 'react-native-fabric';
import Intercom from 'react-native-intercom';
import { Navigation } from 'react-native-navigation';
import CheckoutInfoItem from '../../../../../../CheckoutInfoItem/index';
import BorderedButton from '../../../../../Buttons/BorderedButton/index';
import BottomPanel from '../../../../../Modals/BottomPanel/index';
import AddressFlow from '../../../../../../AddressFlow/index';
import AddPaymentModal from '../../../../../Modals/AddPaymentModal/index';
import OrderConfirmed from '../../../../../../../scenes/OrderConfirmed/index';
import OrderDetailsScreen from '../../../../../../../scenes/ProfileScreen/ProfileOrdersScreen/OrderDetailsScreen/index';
import { reportError } from '../../../../../../../lib/utils/ErrorHandling/ErrorHandling';
import { createNewOffer } from '../../../../../../../redux/Inventory/Offers/actions';
import Fade from '../../../../../Fade/index';
import styles from './styles';
import { chargeCard } from '../../../../../../../redux/User/Data/actions';
import { Scaled } from '../../../../../../../themes';
import {
  buyerShippingFee,
  fetchNextCheapestListing,
} from '../../../../../../../lib/utils/ListingUtils';
import BottomPromptModal from '../../../../../Modals/BottomPromptModal';
import { roundToFixed } from '../../../../../../../lib/utils/NumberFormatter';
import { triggerMediumHapticFeedback } from '../../../../../../../lib/utils/DeviceUtils';

import Routes from '../../../../../../../navigation/NavigationRouter/RouteActions/Routes';
import Colors from '../../../../../../../themes/Colors';

const ADDRESS_PADDING = Scaled.screen.width * 0.12;

const showErrorModal = () =>
  Alert.alert('Form Incomplete', 'Please complete the checkout form', [
    { text: 'OK' },
  ]);

const CLOSE_MODAL_TIMEOUT = 150;
const ANIMATION_TIMEOUT = 2550;

class CheckoutDetails extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedAddress: null,
      lastFour: '',
      creditBrand: '',
      addressState: '',
      stripeCardId: null,
      showPaymentFormModal: false,
      showAddAddressModal: false,
      orderStatusIsVisible: false,
      order: {},
      loading: false,
      showAddressList: false,
      showCheckoutConfirmation: false,
      checkoutOperationSuccess: false,
      checkoutOperationFailure: false,
      modalIsConfirmationView: true,
      errorStatus: '',
      errorButtonText: 'View Next Listing',
    };

    this.togglePaymentModalVisibility = this.togglePaymentModalVisibility.bind(
      this,
    );
    this.toggleAddAddress = this.toggleAddAddress.bind(this);
    this.checkoutCompletion = this.checkoutCompletion.bind(this);
    this.toggleAddressList = this.toggleAddressList.bind(this);
    this.addressSelected = this.addressSelected.bind(this);
    this.closeOrderDetails = this.closeOrderDetails.bind(this);
    this.toggleCheckoutModal = this.toggleCheckoutModal.bind(this);
    this.paymentSelected = this.paymentSelected.bind(this);
    this.toggleCheckoutConfirmModal = this.toggleCheckoutConfirmModal.bind(
      this,
    );
    this.purchaseProduct = this.purchaseProduct.bind(this);
    this.purchaseListingAtSamePrice = this.purchaseListingAtSamePrice.bind(
      this,
    );
    this.errorButtonOnPress = this.errorButtonOnPress.bind(this);
    this.toggleBottomButton = this.toggleBottomButton.bind(this);
    this.hideCheckoutConfirmModal = this.hideCheckoutConfirmModal.bind(this);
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
    if (!this.state.selectedAddress || !this.state.stripeCardId) {
      showErrorModal();
      return;
    }
    await this.setState({ loading: true });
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
      const IS_OFFER = 0;

      await dispatch(createNewOffer(offerParams));
      this.props.presentOrderConfirmed(IS_OFFER);
      triggerMediumHapticFeedback();
      this.setState({ loading: false, checkoutOperationSuccess: true });
      this.props.toggleNavbar();
      setTimeout(() => {
        this.hideCheckoutConfirmModal();
      }, ANIMATION_TIMEOUT);
    } catch (err) {
      reportError(err);
      this.props.toggleNavbar();
      triggerMediumHapticFeedback();
      this.setState({ loading: false, checkoutOperationSuccess: false });
    }
  }

  async purchaseListingAtSamePrice(listing) {
    const {
      selectedAddress: { id: addressID },
    } = this.state;
    const { uuid, dispatch, product } = this.props;
    const { id: listingID } = listing;

    try {
      const purchasedListing = await dispatch(
        chargeCard(this.state.stripeCardId, uuid, addressID, listingID),
      );

      const createdOrder = {
        isOffer: false,
        ...purchasedListing,
        listing: { ...listing, product },
      };

      triggerMediumHapticFeedback();
      this.setState({
        order: createdOrder,
        loading: false,
        checkoutOperationSuccess: true,
      });

      setTimeout(() => {
        this.hideCheckoutConfirmModal();
      }, ANIMATION_TIMEOUT);

      this.props.toggleNavbar();
      this.props.presentOrderConfirmed(purchasedListing.order_number);
    } catch (err) {
      if (!err.message.includes('sold') && !err.message.includes('held')) {
        const message = reportError(err);
        this.setState({
          errorStatus: message,
          checkoutOperationFailure: true,
          loading: false,
        });
        this.props.toggleNavbar();
        return;
      }

      const newListing = await fetchNextCheapestListing(
        product.id,
        listing.size,
        dispatch,
      );

      if (!newListing) {
        triggerMediumHapticFeedback();
        await this.setState({
          errorButtonText: 'Find Another Size',
          errorStatus: 'There are no more available listings.',
          checkoutOperationFailure: true,
          loading: false,
        });
      } else if (listing.asking_price === newListing.asking_price) {
        this.purchaseListingAtSamePrice(newListing);
      } else {
        this.props.updateAlreadySoldListing(newListing);
        triggerMediumHapticFeedback();
        await this.setState({
          errorStatus:
            'Someone just purchased listing, although we have another available.',
          checkoutOperationFailure: true,
          loading: false,
        });
        this.props.toggleNavbar();
      }
    }
  }

  async purchaseProduct() {
    await this.setState({ loading: true });
    this.props.toggleNavbar();

    const {
      selectedAddress: { id: addressID },
    } = this.state;
    const { uuid, dispatch, product, listing } = this.props;
    const { id: listingID } = listing;

    try {
      const purchasedListing = await dispatch(
        chargeCard(this.state.stripeCardId, uuid, addressID, listingID),
      );

      const createdOrder = {
        isOffer: false,
        ...purchasedListing,
        listing: { ...listing, product },
      };

      triggerMediumHapticFeedback();
      this.setState({
        order: createdOrder,
        loading: false,
        checkoutOperationSuccess: true,
      });

      setTimeout(() => {
        this.hideCheckoutConfirmModal();
      }, ANIMATION_TIMEOUT);

      this.props.toggleNavbar();
      this.props.presentOrderConfirmed(purchasedListing.order_number);
      Answers.logPurchase(
        this.props.listing.asking_price,
        'USD',
        true,
        this.props.product.name,
        this.props.product.subcategory.name,
        `${this.props.product.id}`,
      );
    } catch (err) {
      if (!err.message.includes('sold') && !err.message.includes('held')) {
        const message = reportError(err);
        this.setState({
          errorStatus: message,
          checkoutOperationFailure: true,
          loading: false,
        });
        this.props.toggleNavbar();
        return;
      }

      const newListing = await fetchNextCheapestListing(
        product.id,
        listing.size,
        dispatch,
      );

      if (!newListing) {
        triggerMediumHapticFeedback();
        await this.setState({
          errorButtonText: 'Find Another Size',
          errorStatus: 'There are no more available listings.',
          checkoutOperationFailure: true,
          loading: false,
        });
      } else if (listing.asking_price === newListing.asking_price) {
        this.purchaseListingAtSamePrice(newListing);
      } else {
        this.props.updateAlreadySoldListing(newListing);
        triggerMediumHapticFeedback();
        await this.setState({
          errorStatus:
            'This listing has already been purchased; there is currently another available for the same price.',
          checkoutOperationFailure: true,
          loading: false,
        });
      }
      this.props.toggleNavbar();
    }
  }

  async errorButtonOnPress() {
    if (this.state.errorStatus.includes('no more available')) {
      setTimeout(() => {
        this.toggleCheckoutModal();
        const revertToDetails = true;
        this.props.toggleCheckoutModal(revertToDetails);
      }, 500);
      return;
    }
    await this.setState({
      checkoutOperationFailure: false,
    });
  }

  paymentSelected(source, lastFour, creditBrand, addressState) {
    this.setState({
      stripeCardId: source,
      lastFour,
      creditBrand,
      showPaymentFormModal: false,
      addressState,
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
      Intercom.displayConversationsList();
    } else {
      this.setState({ orderStatusIsVisible: true });
    }
  }

  checkoutCompletion() {
    const { isOrderConfirmed, offerSelected } = this.props;
    if (this.state.loading) return;
    if (isOrderConfirmed) {
      this.confirmedButtonOnPress();
    } else if (offerSelected) {
      this.offerSubmitPressed();
    } else {
      this.purchaseProduct();
    }
  }

  toggleBottomButton() {
    if (this.state.loading) {
      return;
    } else if (this.props.isOrderConfirmed) {
      this.confirmedButtonOnPress();
    } else if (!this.state.selectedAddress || !this.state.stripeCardId) {
      showErrorModal();
    } else if (this.state.addressState === '') {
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
          name: Routes.BillingAddressUpdateScreen,
          passProps: {
            cardToken: this.state.stripeCardId,
            callback: addressState => this.setState({ addressState }),
          },
        },
      });
    } else {
      this.toggleCheckoutConfirmModal();
    }
  }

  toggleCheckoutConfirmModal() {
    this.setState({
      showCheckoutConfirmation: !this.state.showCheckoutConfirmation,
    });
    setTimeout(() => {
      this.setState({
        checkoutOperationSuccess: false,
        checkoutOperationFailure: false,
      });
    }, CLOSE_MODAL_TIMEOUT);
  }

  hideCheckoutConfirmModal() {
    if (this.state.loading) return;
    this.setState({
      showCheckoutConfirmation: false,
    });
    setTimeout(() => {
      this.setState({
        checkoutOperationSuccess: false,
        checkoutOperationFailure: false,
      });
    }, CLOSE_MODAL_TIMEOUT);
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
          searchMarginTop={ADDRESS_PADDING}
          isPaymentCheckout
        />
      </Fade>
    );
  }

  renderAcceptBlurb() {
    if (this.props.offerSelected) {
      return 'Once a seller accepts your offer, the transaction will be processed.';
    }
    // TODO : add link for on click purchase and return policy, ASK JOHNNY
    return 'By proceeding, I agree to the Purchase & Return policy.';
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
          selectCard={this.paymentSelected}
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
        {this.props.showCheckout && (
          <BottomPromptModal
            chargeAmount={this.props.price}
            bottomModalIsVisible={this.state.showCheckoutConfirmation}
            closeModal={this.hideCheckoutConfirmModal}
            disableSwipes
            onPressButton={this.checkoutCompletion}
            confirmationView={this.state.modalIsConfirmationView}
            modalSucceededOperation={this.state.checkoutOperationSuccess}
            modalFailedOperation={this.state.checkoutOperationFailure}
            isLoading={this.state.loading}
            item={this.props.listing}
            operationText={this.props.offerSelected ? 'Offer' : 'Purchase'}
            isCheckout
            totalAmount={roundToFixed(
              parseInt(this.props.price, 10) + buyerShippingFee(),
            )}
            priceAmount={this.props.price}
            confirmationText={
              this.props.offerSelected ? 'Confirm Offer' : 'Confirm Purchase'
            }
            feesAmount={`${buyerShippingFee()}`}
            acceptBlurb={this.renderAcceptBlurb()}
            errorStatus={this.state.errorStatus}
            errorButtonOnPress={this.errorButtonOnPress}
            errorButtonText={this.state.errorButtonText}
            headerText="Confirm "
          />
        )}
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
            <Text style={styles.totalText}>Total Cost</Text>
            <Text style={styles.shippingIncluded} numberOfLines={1}>
              Shipping Included
            </Text>
          </View>
          <Text style={styles.price} numberOfLines={1}>
            ${buyerShippingFee() + +price}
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
    const { isOrderConfirmed } = this.props;
    if (isOrderConfirmed) {
      return this.renderConfirmationText();
    }
    return 'CHECKOUT';
  }

  renderBorderedButton() {
    const { isOrderConfirmed } = this.props;
    if (isOrderConfirmed) return null;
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
        onPress={this.toggleBottomButton}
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
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    photos: PropTypes.arrayOf(PropTypes.string),
    subcategory: PropTypes.shape({ name: PropTypes.string.isRequired }),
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
  updateAlreadySoldListing: PropTypes.func.isRequired,
  toggleCheckoutModal: PropTypes.func.isRequired,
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
