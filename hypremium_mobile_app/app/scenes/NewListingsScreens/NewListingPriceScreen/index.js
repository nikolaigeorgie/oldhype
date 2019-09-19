import React, { PureComponent } from 'react';
import { Dimensions, Keyboard } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { connect } from 'react-redux';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';
import NewListingPriceScreenView from './Views';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import { getHighestOffer } from '../../../redux/Inventory/Offers/actions';
import { deviceKeyboardHeight } from '../../../lib/utils/DeviceUtils';
import Routes from '../../../navigation/NavigationRouter/RouteActions/Routes';
import { feesForListing } from '../../../lib/utils/ListingUtils';
import { getCheapestListings } from '../../../redux/Inventory/Products/actions';

const { height } = Dimensions.get('window');

const KEYBOARD_PRESENTATION_DELAY = 1000;
const MIN_PRICE = 20;
const MAX_PRICE = 100000;
const OVERVIEW_BUTTON_HEIGHT = 50;
const OVERVIEW_BUTTON_DELAY = 300;

class NewListingPriceScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      price: this.props.newListing.askingPrice
        ? `${this.props.newListing.askingPrice}`
        : '',
      keyboardAdjustHeight: deviceKeyboardHeight[height] || 291,
      showOverviewButton: false,
      keyboardIsVisible: true,
      showPriceError: false,
      highestOffer: 0,
      offerId: -1,
      priceGraphModalVisible: false,
      lowestPrice: 0,
      lowestPriceLoading: true,
      highestOfferLoading: true,
    };

    this.keyboardWillShow = this.keyboardWillShow.bind(this);
    this.navigateToSummary = this.navigateToSummary.bind(this);
    this.handlePriceChange = this.handlePriceChange.bind(this);
    this.updateButtonVisibility = this.updateButtonVisibility.bind(this);
    this.setKeyboardIsShowing = this.setKeyboardIsShowing.bind(this);
    this.payoutAmount = this.payoutAmount.bind(this);
    this.feeAmount = this.feeAmount.bind(this);
    this.setupData = this.setupData.bind(this);
    this.handleNavigateBack = this.handleNavigateBack.bind(this);
    this.toggleGraphModal = this.toggleGraphModal.bind(this);
    this.closeModal = this.closeModal.bind(this);
    this.focusInput = this.focusInput.bind(this);
    this.registerCashAmountInputRef = this.registerCashAmountInputRef.bind(
      this,
    );
    Navigation.events().bindComponent(this);
  }

  componentDidMount() {
    trackScreenView('NewListingSelectPriceScreen');
    this.keyboardWillShowListener = Keyboard.addListener(
      'keyboardWillShow',
      this.keyboardWillShow,
    );
  }

  componentWillUnmount() {
    this.keyboardWillShowListener.remove();
  }

  setKeyboardIsShowing(newState) {
    this.setState({ keyboardIsVisible: newState });
  }

  setupData() {
    this.fetchHighestOffer();
    this.fetchLowestPrice();
    if (this.state.price) {
      this.handlePriceChange(this.state.price);
    }
  }

  componentDidAppear() {
    this.setupData();
    this.focusInput();
  }

  focusInput() {
    this.cashAmountInput.focus();
  }

  handleNavigateBack() {
    Keyboard.dismiss();
    Navigation.pop(this.props.componentId);
  }

  keyboardWillShow() {
    setTimeout(
      () => this.setState({ keyboardIsVisible: true }),
      OVERVIEW_BUTTON_DELAY,
    );
  }

  feeAmount() {
    const { price } = this.state;
    return feesForListing(price);
  }

  payoutAmount(totalAmount) {
    const payout = +totalAmount - this.feeAmount();
    return payout < 0 ? 0 : payout.toFixed(2);
  }

  navigateToSummary(inputRef = this.cashAmountInput, isOffer = false) {
    const offerAmount = this.payoutAmount(this.state.highestOffer);
    const product = { ...this.props.product };
    const newListing = { ...this.props.newListing };
    newListing.price = isOffer
      ? String(this.state.highestOffer)
      : String(this.state.price);

    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.NewListingSummaryScreen,
        options: {
          popGesture: false,
          bottomTabs: { visible: false },
        },
        passProps: {
          product,
          newListing,
          isDraft: this.props.isDraft,
          listingDetailsInProfile: this.props.listingDetailsInProfile,
          accessedFromProfile: this.props.accessedFromProfile,
          accessedFromProduct: this.props.accessedFromProduct,
          price: this.state.price,
          isOffer,
          isManual: this.props.isManual,
          offer: { offerId: this.state.offerId, payoutAmount: offerAmount },
        },
      },
    });
  }

  handlePriceChange(price) {
    this.setState({ price });
    this.updateButtonVisibility(price);
  }

  updateButtonVisibility(price) {
    if (
      price >= MIN_PRICE &&
      price <= MAX_PRICE &&
      !this.state.showOverviewButton
    ) {
      this.setState({ showOverviewButton: true, showPriceError: false });
    } else if (price < MIN_PRICE && this.state.showOverviewButton) {
      this.setState({ showOverviewButton: false, showPriceError: false });
    } else if (price > MAX_PRICE && this.state.showOverviewButton) {
      this.setState({ showOverviewButton: false, showPriceError: true });
    }
  }

  async fetchHighestOffer() {
    await this.setState({ highestOfferLoading: true });
    const {
      dispatch,
      product: { id },
      newListing: { size },
    } = this.props;
    try {
      const highestOffer = await dispatch(getHighestOffer(id, size));
      this.setState({
        highestOffer: highestOffer.charge_amount / 100,
        offerId: highestOffer.id,
      });
    } catch (err) {
      reportError(err);
    }
    this.setState({ highestOfferLoading: false });
  }

  async fetchLowestPrice() {
    await this.setState({ lowestPriceLoading: true });
    try {
      const listings = await this.props.dispatch(
        getCheapestListings(this.props.product.id),
      );

      let lowestPrice = listings.filter(
        item => item.size === this.props.newListing.size,
      );

      lowestPrice = lowestPrice.length > 0 ? lowestPrice[0].asking_price : 0;
      this.setState({ lowestPrice });
    } catch (err) {
      reportError(err);
    }
    this.setState({ lowestPriceLoading: false });
  }

  toggleGraphModal() {
    Keyboard.dismiss();
    this.setState({
      priceGraphModalVisible: !this.state.priceGraphModalVisible,
    });
  }

  closeModal() {
    this.setState({
      priceGraphModalVisible: !this.state.priceGraphModalVisible,
    });
    setTimeout(() => {
      this.cashAmountInput.focus();
    }, KEYBOARD_PRESENTATION_DELAY);
  }

  registerCashAmountInputRef(ref) {
    this.cashAmountInput = ref;
  }

  render() {
    return (
      <NewListingPriceScreenView
        accessedFromProfile={this.props.accessedFromProfile}
        onChangeValue={this.handlePriceChange}
        payoutAmount={this.payoutAmount(this.state.price)}
        highestOffer={this.state.highestOffer}
        handleOffer={this.navigateToSummary}
        listingFee={this.state.feePercent}
        inputOnPress={this.focusInput}
        feeAmount={this.feeAmount()}
        componentId={this.props.componentId}
        navigateToSummary={this.navigateToSummary}
        overviewButtonHeight={OVERVIEW_BUTTON_HEIGHT}
        showOverviewButton={
          this.state.showOverviewButton && this.state.keyboardIsVisible
        }
        registerCashAmountInputRef={this.registerCashAmountInputRef}
        keyboardAdjustHeight={this.state.keyboardAdjustHeight}
        preloadedDraftPrice={this.props.newListing.askingPrice || '0'}
        showPriceError={this.state.showPriceError}
        setKeyboardIsShowing={this.setKeyboardIsShowing}
        handleNavigateBack={this.handleNavigateBack}
        lastSoldPrice={this.props.product.last_sold_at}
        productId={this.props.product.id}
        priceGraphModalVisible={this.state.priceGraphModalVisible}
        toggleGraphModal={this.toggleGraphModal}
        closeModal={this.closeModal}
        lowestPrice={this.state.lowestPrice}
        highestOfferLoading={this.state.highestOfferLoading}
        lowestPriceLoading={this.state.lowestPriceLoading}
        cashAmountInput={this.cashAmountInput}
      />
    );
  }
}

NewListingPriceScreen.propTypes = {
  product: PropTypes.shape({
    category: PropTypes.string,
    name: PropTypes.string,
    id: PropTypes.number,
    photos: PropTypes.arrayOf(PropTypes.string),
    products: PropTypes.array,
    sku: PropTypes.string,
    last_sold_at: PropTypes.number,
  }).isRequired,
  newListing: PropTypes.shape({
    askingPrice: PropTypes.number,
    size: PropTypes.string.isRequired,
    isNew: PropTypes.bool.isRequired,
    id: PropTypes.number,
    defects: PropTypes.arrayOf(PropTypes.bool),
    tags: PropTypes.bool,
    packaging: PropTypes.string.isRequired,
    userPhotos: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string,
        base64: PropTypes.string,
        url: PropTypes.string,
      }),
    ),
  }).isRequired,
  accessedFromProfile: PropTypes.bool,
  accessedFromProduct: PropTypes.bool,
  componentId: PropTypes.string.isRequired,
  listingDetailsInProfile: PropTypes.string,
  dispatch: PropTypes.func.isRequired,
  isDraft: PropTypes.bool,
  isManual: PropTypes.bool,
};

NewListingPriceScreen.defaultProps = {
  accessedFromProfile: false,
  listingDetailsInProfile: '',
  accessedFromProduct: false,
  isDraft: false,
  isManual: false,
};

export default connect(
  null,
  null,
)(NewListingPriceScreen);
