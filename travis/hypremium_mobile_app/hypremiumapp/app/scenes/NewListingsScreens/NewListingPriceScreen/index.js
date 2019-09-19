import React, { PureComponent } from 'react';
import { Dimensions, Keyboard } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { reportError } from '../../../redux/Errors/actions';
import NewListingPriceScreenView from './Views';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import { getHighestOffer } from '../../../redux/Inventory/Offers/actions';
import { deviceKeyboardHeight } from '../../../lib/utils/DeviceUtils';

const roundToDecimals = (value, decimals) => {
  const shifted = Math.round(`${value}e${decimals}`);
  return Number(`${shifted}e-${decimals}`);
};

const handleNavigateBack = () => {
  Keyboard.dismiss();
  NavigationActions.pop();
};

const { height } = Dimensions.get('window');

const MIN_PRICE = 20;
const MAX_PRICE = 10000;
const OVERVIEW_BUTTON_HEIGHT = 50;
const OVERVIEW_BUTTON_DELAY = 300;
const CALLBACK_FOR_NAVIGATION = 500;

class NewListingPriceScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      price: this.props.newListing.askingPrice
        ? `${this.props.newListing.askingPrice}`
        : '',
      feePercent: '8',
      sellerShippingCost: 5,
      keyboardAdjustHeight: deviceKeyboardHeight[height] || 291,
      showOverviewButton: false,
      keyboardIsVisible: true,
      showPriceError: false,
      highestOffer: 0,
      offerId: -1,
    };

    this.keyboardWillShow = this.keyboardWillShow.bind(this);
    this.navigateToSummary = this.navigateToSummary.bind(this);
    this.handlePriceChange = this.handlePriceChange.bind(this);
    this.updateButtonVisibility = this.updateButtonVisibility.bind(this);
    this.setKeyboardIsShowing = this.setKeyboardIsShowing.bind(this);
    this.payoutAmount = this.payoutAmount.bind(this);
    this.feeAmount = this.feeAmount.bind(this);
    this.setupData = this.setupData.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewListingSelectPriceScreen');
    setTimeout(this.setupData, CALLBACK_FOR_NAVIGATION);
    this.keyboardWillShowListener = Keyboard.addListener(
      'keyboardWillShow',
      this.keyboardWillShow,
    );
  }

  setupData() {
    this.fetchHighestOffer();
    if (this.state.price) {
      this.handlePriceChange(this.state.price);
    }
  }

  componentWillUnmount() {
    this.keyboardWillShowListener.remove();
  }

  setKeyboardIsShowing(newState) {
    this.setState({ keyboardIsVisible: newState });
  }

  keyboardWillShow() {
    setTimeout(
      () => this.setState({ keyboardIsVisible: true }),
      OVERVIEW_BUTTON_DELAY,
    );
  }

  feeAmount() {
    const hpPercent = parseFloat(this.state.feePercent) / 100;
    const stripePercent = 0.029;
    const shipping = this.state.sellerShippingCost;
    const fee =
      +this.state.price * (hpPercent + stripePercent) + 2.3 + shipping;
    return roundToDecimals(fee, 2).toFixed(2);
  }

  payoutAmount(totalAmount) {
    const payout =
      +totalAmount -
      this.feeAmount(
        this.state.price,
        this.state.feePercent,
        this.state.sellerShippingCost,
      );

    return payout < 0 ? 0 : payout.toFixed(2);
  }

  navigateToSummary(inputRef, isOffer) {
    const offerAmount = this.payoutAmount(this.state.highestOffer);
    const product = { ...this.props.product };
    const newListing = { ...this.props.newListing };
    newListing.price = isOffer
      ? String(this.state.highestOffer)
      : String(this.state.price);

    NavigationActions.newListingSummaryScreen({
      product,
      newListing,
      accessedFromProfile: this.props.accessedFromProfile,
      accessedFromProduct: this.props.accessedFromProduct,
      inputRef,
      isOffer,
      offer: { offerId: this.state.offerId, payoutAmount: offerAmount },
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
      await dispatch(reportError(err));
    }
  }

  render() {
    return (
      <NewListingPriceScreenView
        onChangeValue={this.handlePriceChange}
        payoutAmount={this.payoutAmount(this.state.price)}
        highestOffer={this.state.highestOffer}
        handleOffer={this.navigateToSummary}
        listingFee={this.state.feePercent}
        feeAmount={this.feeAmount()}
        navigateToSummary={this.navigateToSummary}
        overviewButtonHeight={OVERVIEW_BUTTON_HEIGHT}
        showOverviewButton={
          this.state.showOverviewButton && this.state.keyboardIsVisible
        }
        keyboardAdjustHeight={this.state.keyboardAdjustHeight}
        sellerShippingCost={this.state.sellerShippingCost}
        preloadedDraftPrice={this.props.newListing.askingPrice || '0'}
        showPriceError={this.state.showPriceError}
        setKeyboardIsShowing={this.setKeyboardIsShowing}
        handleNavigateBack={handleNavigateBack}
        lastSoldPrice={this.props.product.last_sold_at}
        productId={this.props.product.id}
      />
    );
  }
}

NewListingPriceScreen.propTypes = {
  product: PropTypes.shape({
    category: PropTypes.string,
    name: PropTypes.string,
    id: PropTypes.number,
    photos_thumb: PropTypes.arrayOf(PropTypes.string),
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
};

NewListingPriceScreen.defaultProps = {
  accessedFromProfile: false,
  accessedFromProduct: false,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(NewListingPriceScreen);
