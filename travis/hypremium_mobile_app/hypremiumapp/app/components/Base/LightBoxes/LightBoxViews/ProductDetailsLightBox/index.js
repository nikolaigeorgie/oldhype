import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
  View,
  ScrollView,
  Dimensions,
  LayoutAnimation,
  AsyncStorage,
  Keyboard,
} from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import FastImage from 'react-native-fast-image';
import {
  indexProductsByIds,
  pageViewed,
  productViewCount,
} from '../../../../../redux/Inventory/Products/actions';
import PinAndShareButton from '../../../../../navigation/PinAndShareButton/index';
import TopToolBar from './ProductDetails/TopToolBar/index';
import MiddleDetails from './ProductDetails/MiddleDetails/index';
import BottomDetails from './ProductDetails/BottomDetails/index';
import CheckoutDetails from './Checkout/CheckoutDetails/index';

import styles from './styles';
import { reportError } from '../../../../../redux/Errors/actions';
import ProductImageDetails from './ProductImageDetails/index';
import CouponModal from '../../../Modals/CouponModal/index';
import { trackScreenView } from '../../../../../lib/GoogleAnalytics/index';
import PriceConfirmation from './PriceConfirmation/index';
import {
  springAnimation,
  fastSpringAnimation,
} from '../../../../../lib/utils/AnimationUtils';
import { getHighestOffer } from '../../../../../redux/Inventory/Offers/actions';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SCREEN_HEIGHT = Dimensions.get('window').height;
const DEFAULT_IMAGE_HEIGHT = SCREEN_HEIGHT / 1.4;
const ORDER_CONFIRMED_IMAGE_TOP = ifIphoneX('30%') || '31%';
const CHECKOUT_IMAGE_TOP = ifIphoneX('21%') || '22%';
const CHECKOUT_IMAGE_HEIGHT = SCREEN_HEIGHT / 5;
const TRANSITION_TO_SELL_ITEM = 1000;
const SOLD_OUT_OFFER_ANIMATION = 500;
const RESET_VIEW_ANIMATION = 250;
const POP_AFTER_CLOSE_ANIMATION = 250;
const NORMAL_TRANSITION_ANIMATION = 100;
const ANIMATED_TRANSITION_ANIMATION = 300;
const MIN_PRICE = 20;
const MAX_PRICE = 10000;
const BASE_IMAGE_LIST_TOP = ifIphoneX(0) || 35;

class ProductDetailsLightBox extends Component {
  constructor(props) {
    super(props);
    this.state = {
      opacity: 0,
      width: this.props.width,
      height: this.props.height,
      imageListHeight: this.props.height,
      position: { x: this.props.x, y: this.props.y },
      animatableOpacity: 0,
      imageListTop: BASE_IMAGE_LIST_TOP,
      checkoutDetailsBottom: 80,
      order_id: 0,
      animatedBackground: 0,
      offerPrice: '0',
      productPrice: '0',
      showPriceError: false,
      showCheckout: false,
      showPriceConfirmation: false,
      selectedNewProduct: null,
      opened: false,
      priceTrendViewIsNotVisible: true,
      relatedProductsViewIsNotVisible: true,
      scrollEnabled: true,
      isOrderConfirmed: false,
      showCouponModal: false,
      offerInputFocused: false,
      buyNowSelected: false,
      offerSelected: true,
      hasSeenProductsPage: true,
      soldOutProductSelected: false,
      listings: [],
      loading: true,
      highestOffer: 0,
      isMounted: false,
      resetSelectedOffer: false,
      isNavbarClickable: true,
      isProductDetailsView: false,
    };
    this.keyboardWillHide = this.keyboardWillHide.bind(this);
    this.keyboardWillShow = this.keyboardWillShow.bind(this);
    this.onPressOrder = this.onPressOrder.bind(this);
    this.onPressOffer = this.onPressOffer.bind(this);
    this.closeLightBox = this.closeLightBox.bind(this);
    this.dismissOrderDetails = this.dismissOrderDetails.bind(this);
    this.hidePriceConfirmation = this.hidePriceConfirmation.bind(this);
    this.navigateToSellItem = this.navigateToSellItem.bind(this);
    this.priceConfirmed = this.priceConfirmed.bind(this);
    this.createOffer = this.createOffer.bind(this);
    this.listingSelected = this.listingSelected.bind(this);
    this.toggleCheckout = this.toggleCheckout.bind(this);
    this.fetchHighestOffer = this.fetchHighestOffer.bind(this);
    this.handlePriceChange = this.handlePriceChange.bind(this);
    this.enableScrolling = this.enableScrolling.bind(this);
    this.disableScrolling = this.disableScrolling.bind(this);
    this.hideCheckout = this.hideCheckout.bind(this);
    this.toggleNavbar = this.toggleNavbar.bind(this);
    this.animateBottom = this.animateBottom.bind(this);
    this.toggleOrderConfirmed = this.toggleOrderConfirmed.bind(this);
    this.presentOrderConfirmed = this.presentOrderConfirmed.bind(this);
    this.toggleCouponModal = this.toggleCouponModal.bind(this);
    this.registerMiddleDetailsRef = this.registerMiddleDetailsRef.bind(this);
    this.registerBottomDetailsRef = this.registerBottomDetailsRef.bind(this);
    this.registerScrollViewRef = this.registerScrollViewRef.bind(this);
    this.registerTopBarRef = this.registerTopBarRef.bind(this);
    this.closeLightBox = this.closeLightBox.bind(this);
    this.imageLoading = this.imageLoading.bind(this);
    this.imageLoadingComplete = this.imageLoadingComplete.bind(this);
  }

  componentWillMount() {
    this.keyboardWillShowListener = Keyboard.addListener(
      'keyboardWillShow',
      this.keyboardWillShow,
    );
    this.keyboardWillHideListener = Keyboard.addListener(
      'keyboardWillHide',
      this.keyboardWillHide,
    );
  }

  componentDidMount() {
    trackScreenView('detailProductScreen');
    if (this.props.normalPresentation) {
      this.pushToPresentation();
    } else {
      this.animateToFullView();
    }
    this.updateViewCount();
    this.checkIfViewedPage();
  }

  componentWillUpdate() {
    if (this.state.opened) {
      LayoutAnimation.configureNext(springAnimation);
    } else {
      LayoutAnimation.configureNext(fastSpringAnimation);
    }
  }

  componentWillUnmount() {
    LayoutAnimation.configureNext(null);
    this.setState({
      showCheckout: false,
    });
    this.keyboardWillShowListener.remove();
    this.keyboardWillHideListener.remove();
  }

  onPressOrder() {
    if (this.state.soldOutProductSelected) return;

    this.setState({
      buyNowSelected: true,
      offerSelected: false,
    });
  }

  onPressOffer() {
    if (this.state.soldOutProductSelected) return;

    this.setState({
      buyNowSelected: false,
      offerSelected: true,
    });
  }

  imageLoading() {
    // TODO show indicator maybe for loading
  }

  imageLoadingComplete() {
    this.setState({ isProductDetailsView: true });
  }

  animateToFullView() {
    setTimeout(() => {
      this.setState({
        opened: true,
        height: SCREEN_HEIGHT,
        imageListHeight: DEFAULT_IMAGE_HEIGHT,
        width: SCREEN_WIDTH,
        position: { x: 0, y: 0 },
        opacity: 1,
        imageListTop: BASE_IMAGE_LIST_TOP,
        animatedBackground: 1,
      });

      setTimeout(async () => {
        if (!this.productMiddleDetails) return;
        this.productMiddleDetails.getWrappedInstance().detailsView.fadeInUp();
        this.topToolBar.productHeader.fadeInDown();

        this.setState({ animatableOpacity: 1 });
        this.refreshProduct();

        FastImage.preload(
          [{ uri: this.props.product.photos[0] }],
          this.imageLoading,
          this.imageLoadingComplete,
        );
      }, RESET_VIEW_ANIMATION);
    }, ANIMATED_TRANSITION_ANIMATION);
  }

  async refreshProduct() {
    const { dispatch, product } = this.props;
    this.setState({ loading: true });
    try {
      const updatedProduct = await dispatch(indexProductsByIds(product.id));
      const { listings } = updatedProduct[0];
      this.setState({ listings });
      this.productMiddleDetails.getWrappedInstance().showLowestPrice();
      if (this.props.showSizeList) {
        this.productMiddleDetails.getWrappedInstance().toggleModal();
      }
    } catch (err) {
      // TODO handle report correctly
      // await this.props.dispatch(reportError(err));
    }
    this.setState({ loading: false });
  }

  async checkIfViewedPage() {
    const hasSeen = await AsyncStorage.getItem('hasSeenProductsPage');
    if (hasSeen !== null) {
      return;
    }

    this.setState({ hasSeenProductsPage: true });

    AsyncStorage.setItem('hasSeenProductsPage', 'true');
  }

  pushToPresentation() {
    this.setState({
      opened: true,
      height: SCREEN_HEIGHT,
      imageListHeight: DEFAULT_IMAGE_HEIGHT,
      width: SCREEN_WIDTH,
      position: { x: 1000, y: 0 },
      opacity: 1,
      imageListTop: 0,
      animatedBackground: 1,
    });

    if (!this.productMiddleDetails) return;
    this.productMiddleDetails.getWrappedInstance().detailsView.fadeInUp();
    this.topToolBar.productHeader.fadeInDown();

    this.setState({ animatableOpacity: 1 });
    setTimeout(() => {
      this.setState({
        position: { x: 0, y: 0 },
      });
      this.refreshProduct();
    }, NORMAL_TRANSITION_ANIMATION);
  }

  keyboardWillShow() {
    if (this.state.showCouponModal) return;
    this.setState({ offerInputFocused: true });
  }

  keyboardWillHide() {
    if (this.state.showCouponModal) return;
    this.setState({ offerInputFocused: false });
  }

  async updateViewCount() {
    const { dispatch, product } = this.props;
    try {
      await dispatch(pageViewed(product.id));
      await dispatch(productViewCount(product.id));
    } catch (err) {
      await this.props.dispatch(reportError(err));
    }
  }

  // Modal Functions

  togglePriceConfirmation(selectedNewProduct) {
    const { isOrderConfirmed } = this.state;
    if (isOrderConfirmed) return;
    const productPrice = selectedNewProduct.asking_price;
    this.scrollView.scrollTo({ x: 0, y: 0 });
    this.setState(
      {
        scrollEnabled: false,
        selectedNewProduct,
        productPrice: productPrice === 'SOLD OUT' ? '' : `${productPrice}`,
      },
      () => {
        const COMPLETE_SCROLL = 300;
        setTimeout(() => {
          this.setState({
            imageListHeight: CHECKOUT_IMAGE_HEIGHT,
            imageListTop: CHECKOUT_IMAGE_TOP,
            showPriceConfirmation: true,
            checkoutDetailsBottom: 10,
            resetSelectedOffer: true,
          });
        }, COMPLETE_SCROLL);
      },
    );
  }

  hidePriceConfirmation() {
    this.setState({
      showPriceConfirmation: false,
      scrollEnabled: true,
      imageListHeight: DEFAULT_IMAGE_HEIGHT,
      imageListTop: BASE_IMAGE_LIST_TOP,
      checkoutDetailsBottom: 80,
      showPriceError: false,
      resetSelectedOffer: false,
    });
  }

  // Modal Function
  dismissOrderDetails() {
    this.setState(
      {
        isOrderConfirmed: false,
      },
      () =>
        this.setState(
          { showCheckout: false, scrollEnabled: true },
          this.closeLightBox,
        ),
    );
  }

  closeLightBox() {
    if (this.props.normalPresentation) {
      this.normallyCloseLightBox();
    } else {
      this.animateLightboxToClose();
    }
  }

  normallyCloseLightBox() {
    if (this.state.scrollEnabled && this.state.opened) {
      this.setState({ opened: false, scrollEnabled: false });

      this.productMiddleDetails.getWrappedInstance().detailsView.fadeOutDown();
      this.scrollView.scrollTo({ x: 0, y: 0 });
      setTimeout(() => {
        this.setState({
          opened: false,
          showCheckout: false,
          showPriceConfirmation: false,
          isOrderConfirmed: false,
          imageListTop: 0,
          position: { x: 1000, y: 0 },
          animatedBackground: 1,
        });

        setTimeout(() => {
          this.setState({ opacity: 0 }, NavigationActions.pop);
        }, POP_AFTER_CLOSE_ANIMATION);
      }, RESET_VIEW_ANIMATION);
    }
  }

  async animateLightboxToClose() {
    if (this.state.scrollEnabled && this.state.opened) {
      await this.setState({
        opened: false,
        scrollEnabled: false,
        showPriceConfirmation: false,
        showCheckout: false,
      });

      this.topToolBar.productHeader.fadeOutUp();
      this.productMiddleDetails.getWrappedInstance().detailsView.fadeOutDown();
      this.scrollView.scrollTo({ x: 0, y: 0 });
      setTimeout(() => {
        this.setState({
          opened: false,
          showCheckout: false,
          showPriceConfirmation: false,
          isOrderConfirmed: false,
          height: this.props.height,
          imageListHeight: this.props.height,
          width: this.props.width,
          imageListTop: 0,
          position: { x: this.props.x, y: this.props.y + 3 },
          animatedBackground: 1,
        });

        setTimeout(() => {
          this.setState({ opacity: 0 }, NavigationActions.pop);
        }, POP_AFTER_CLOSE_ANIMATION);
      }, RESET_VIEW_ANIMATION);
    }
  }

  animateBottom(e) {
    if (!this.state.showPriceConfirmation) {
      if (e.nativeEvent.contentOffset.y > 200) {
        if (this.state.priceTrendViewIsNotVisible) {
          this.setState({ priceTrendViewIsNotVisible: false, isMounted: true });
          this.productBottomDetails.priceTrendView.fadeInDown();
        }
      }

      if (e.nativeEvent.contentOffset.y > 280) {
        if (this.state.relatedProductsViewIsNotVisible) {
          this.setState({
            relatedProductsViewIsNotVisible: false,
            isMounted: true,
          });
          this.productBottomDetails.relatedProductsView.fadeInRight();
        }
      }
    }
  }

  async navigateToSellItem(item) {
    this.closeLightBox();
    setTimeout(() => {
      NavigationActions.sellItemSizes(item);
    }, TRANSITION_TO_SELL_ITEM);
  }

  createOffer(selectedItem) {
    setTimeout(() => {
      this.togglePriceConfirmation(selectedItem);
      this.setState({
        offerSelected: true,
        buyNowSelected: false,
        soldOutProductSelected: true,
      });
    }, SOLD_OUT_OFFER_ANIMATION);
  }

  async listingSelected(selectedNewProduct) {
    await this.setState({
      offerSelected: false,
      buyNowSelected: true,
      soldOutProductSelected: false,
    });
    setTimeout(() => {
      this.togglePriceConfirmation(selectedNewProduct);
    }, SOLD_OUT_OFFER_ANIMATION);
  }

  toggleCheckout(selectedProduct) {
    if (this.state.soldOutProductSelected) {
      this.setState({
        offerSelected: true,
        buyNowSelected: false,
      });
    } else {
      this.setState({
        offerSelected: false,
        buyNowSelected: true,
      });
    }

    this.togglePriceConfirmation(selectedProduct);
  }

  async fetchHighestOffer(selectedNewProduct) {
    const {
      dispatch,
      product: { id },
    } = this.props;
    const { size } = selectedNewProduct;
    const { charge_amount: chargeAmount } = await dispatch(
      getHighestOffer(id, size),
    );
    this.setState({
      highestOffer: chargeAmount / 100,
    });
  }

  handlePriceChange(offerPrice) {
    this.setState({ offerPrice: `${offerPrice}` });
    this.updateButtonVisibility(offerPrice);
  }

  enableScrolling() {
    this.setState({ scrollEnabled: true });
  }

  disableScrolling() {
    this.setState({ scrollEnabled: false });
  }

  updateButtonVisibility(offerPrice) {
    if (
      offerPrice >= MIN_PRICE &&
      offerPrice <= MAX_PRICE &&
      !this.state.showOverviewButton
    ) {
      this.setState({ showOverviewButton: true, showPriceError: false });
    } else if (offerPrice < MIN_PRICE && this.state.showOverviewButton) {
      this.setState({ showOverviewButton: false, showPriceError: false });
    } else if (offerPrice > MAX_PRICE && this.state.showOverviewButton) {
      this.setState({ showOverviewButton: false, showPriceError: true });
    }
  }

  priceInputDisabled() {
    if (this.state.offerSelected) {
      return this.state.offerPrice <= 0;
    }
    return false;
  }

  priceConfirmed() {
    Keyboard.dismiss();
    this.setState({ showCheckout: true });
  }

  hideCheckout() {
    if (!this.state.isNavbarClickable) return;
    this.setState({ showCheckout: false });
  }

  toggleNavbar() {
    this.setState({ isNavbarClickable: !this.state.isNavbarClickable });
  }

  toggleOrderConfirmed() {
    this.setState({ isOrderConfirmed: !this.state.isOrderConfirmed });
  }

  presentOrderConfirmed(orderId) {
    this.setState({
      isOrderConfirmed: !this.state.isOrderConfirmed,
      imageListTop: ORDER_CONFIRMED_IMAGE_TOP,
      order_id: orderId,
    });
  }

  toggleCouponModal() {
    this.setState({ showCouponModal: !this.state.showCouponModal });
  }

  registerMiddleDetailsRef(ref) {
    this.productMiddleDetails = ref;
  }

  registerBottomDetailsRef(ref) {
    this.productBottomDetails = ref;
  }

  registerScrollViewRef(ref) {
    this.scrollView = ref;
  }

  registerTopBarRef(ref) {
    this.topToolBar = ref;
  }

  // RENDER UI
  renderDetails() {
    return (
      <MiddleDetails
        product={this.props.product}
        showPriceConfirmation={this.state.showPriceConfirmation}
        ref={this.registerMiddleDetailsRef}
        listingSelected={this.listingSelected}
        toggleCheckout={this.toggleCheckout}
        navigateToSellItem={this.navigateToSellItem}
        createOffer={this.createOffer}
        hasSeenProductsPage={this.state.hasSeenProductsPage}
        listings={this.state.listings}
        loading={this.state.loading}
        fetchHighestOffer={this.fetchHighestOffer}
        resetSelectedOffer={this.state.resetSelectedOffer}
      />
    );
  }

  renderBottomView() {
    const { product } = this.props;
    const { last_sold_at: lastSoldPrice } = product;
    const { brand_id: brandID, subcategory_id: subcategoryId } = product;
    return (
      <BottomDetails
        productId={product.id}
        lastSoldPrice={lastSoldPrice}
        showPriceConfirmation={this.state.showPriceConfirmation}
        brandId={brandID}
        subcategoryId={subcategoryId}
        ref={this.registerBottomDetailsRef}
        height={SCREEN_HEIGHT}
        isRelatedProducts={this.props.isRelatedProducts}
        disableScrolling={this.disableScrolling}
        enableScrolling={this.enableScrolling}
        isMounted={this.state.isMounted}
      />
    );
  }

  renderCheckoutDetails() {
    const { productPrice, offerPrice, offerSelected } = this.state;
    return (
      <CheckoutDetails
        showCheckout={this.state.showCheckout}
        toggleCheckoutModal={this.hideCheckout}
        product={this.props.product}
        listing={this.state.selectedNewProduct}
        isOrderConfirmed={this.state.isOrderConfirmed}
        hideOrderConfirmed={this.toggleOrderConfirmed}
        presentOrderConfirmed={this.presentOrderConfirmed}
        showCouponModal={this.state.showCouponModal}
        closeModal={this.toggleCouponModal}
        offerSelected={this.state.offerSelected}
        price={offerSelected ? offerPrice : productPrice}
        toggleNavbar={this.toggleNavbar}
      />
    );
  }

  renderTopBar() {
    const { name, id, brand } = this.props.product;
    return (
      <TopToolBar
        showCheckout={this.state.showCheckout}
        showPriceConfirmation={this.state.showPriceConfirmation}
        ref={this.registerTopBarRef}
        id={id}
        name={name}
        isOrderConfirmed={this.state.isOrderConfirmed}
        closeLightBox={this.closeLightBox}
        animatableOpacity={this.state.animatableOpacity}
        hideCheckout={this.hideCheckout}
        hidePriceConfirmation={this.hidePriceConfirmation}
        presentCouponModal={this.toggleCouponModal}
        dismissOrderDetails={this.dismissOrderDetails}
        order_id={this.state.order_id}
        offerSelected={this.state.offerSelected}
        brandLogo={brand.logo}
        clickable={this.state.isNavbarClickable}
      >
        <PinAndShareButton productID={id} productName={name} />
      </TopToolBar>
    );
  }

  renderModals() {
    return (
      <View style={{ zIndex: -1 }}>
        <CouponModal
          modalVisibility={this.state.showCouponModal}
          closeModal={this.toggleCouponModal}
        />
      </View>
    );
  }

  renderPriceConfirmation() {
    return (
      <PriceConfirmation
        soldOutProductSelected={this.state.soldOutProductSelected}
        showPriceConfirmation={this.state.showPriceConfirmation}
        continueButtonPressed={this.priceConfirmed}
        offerInputFocused={this.state.offerInputFocused}
        onChangeText={this.handlePriceChange}
        showPriceError={this.state.showPriceError}
        offerSelected={this.state.offerSelected}
        buyNowSelected={this.state.buyNowSelected}
        onPressOrder={this.onPressOrder}
        onPressOffer={this.onPressOffer}
        presentCouponModal={this.toggleCouponModal}
        disabled={this.priceInputDisabled()}
        offerPrice={this.state.offerPrice}
        productPrice={this.state.productPrice}
        highestOffer={this.state.highestOffer}
      />
    );
  }

  render() {
    const { productPrice, offerPrice, offerSelected } = this.state;
    return (
      <View style={[styles.absoluteBackgroundContainer]}>
        <View
          style={[
            styles.container,
            {
              opacity: this.state.opacity,
              height: this.state.height,
              width: this.state.width,
              top: this.state.position.y,
              left: this.state.position.x,
              backgroundColor: `rgba(255,255,255,${
                this.state.animatedBackground
              })`,
            },
          ]}
        >
          {this.renderModals()}
          <ScrollView
            keyboardShouldPersistTaps="handled"
            style={styles.scrollContainer}
            scrollEnabled={this.state.scrollEnabled}
            ref={this.registerScrollViewRef}
            onScrollBeginDrag={this.animateBottom}
            onScroll={this.animateBottom}
            onMomentumScrollBegin={this.animateBottom}
            scrollEventThrottle={16}
          >
            <View style={styles.topViewContainer}>
              {this.renderTopBar()}
              <View style={styles.separator} />
              {!this.state.offerInputFocused && (
                <ProductImageDetails
                  showPriceConfirmation={this.state.showPriceConfirmation}
                  product={this.props.product}
                  listing={this.state.selectedNewProduct}
                  width={this.state.width}
                  height={this.state.imageListHeight}
                  isOrderConfirmed={this.state.isOrderConfirmed}
                  imageListTop={this.state.imageListTop}
                  checkoutDetailsBottom={this.state.checkoutDetailsBottom}
                  price={offerSelected ? offerPrice : productPrice}
                  highestOffer={this.state.highestOffer}
                  isProductDetailsView={this.state.isProductDetailsView}
                />
              )}

              {this.state.opened && this.renderCheckoutDetails()}
              {this.state.opened && this.renderPriceConfirmation()}
              {this.renderDetails()}
            </View>
            {this.renderBottomView()}
          </ScrollView>
        </View>
      </View>
    );
  }
}

ProductDetailsLightBox.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    brand: PropTypes.shape({
      logo: PropTypes.string.isRequired,
    }),
    photos: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,

  x: PropTypes.number,
  y: PropTypes.number,
  height: PropTypes.number,
  width: PropTypes.number,
  isRelatedProducts: PropTypes.bool,
  normalPresentation: PropTypes.bool,
  showSizeList: PropTypes.bool,
};

ProductDetailsLightBox.defaultProps = {
  isRelatedProducts: false,
  normalPresentation: false,
  showSizeList: false,
  height: 0,
  width: 0,
  x: 0,
  y: 0,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(ProductDetailsLightBox);
