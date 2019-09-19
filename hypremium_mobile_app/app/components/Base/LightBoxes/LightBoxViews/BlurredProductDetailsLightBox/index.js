import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
  View,
  ScrollView,
  LayoutAnimation,
  Keyboard,
  Animated,
} from 'react-native';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Navigation } from 'react-native-navigation';
import { Answers } from 'react-native-fabric';
import FastImage from 'react-native-fast-image';
import {
  getCheapestListings,
  pageViewed,
  productViewCount,
} from '../../../../../redux/Inventory/Products/actions';
import PinAndShareButton from '../../../../../navigation/PinAndShareButton/index';
import TopToolBar from './ProductDetails/TopToolBar/index';
import MiddleDetails from './ProductDetails/MiddleDetails/index';
import BottomDetails from './ProductDetails/BottomDetails/index';
import CheckoutDetails from './Checkout/CheckoutDetails/index';

import styles from './styles';
import { reportError } from '../../../../../lib/utils/ErrorHandling/ErrorHandling';
import ProductImageDetails from './ProductImageDetails/index';
import CouponModal from '../../../Modals/CouponModal/index';
import { trackScreenView } from '../../../../../lib/GoogleAnalytics/index';
import PriceConfirmation from './PriceConfirmation/index';
import {
  checkoutAnimation,
  lightSpringAnimation,
} from '../../../../../lib/utils/AnimationUtils';
import { Scaled } from '../../../../../themes';
import { getHighestOffer } from '../../../../../redux/Inventory/Offers/actions';
import { animateProductFeed } from '../../../../../redux/Styles/actions';
import { refreshTokensIfNecessary } from '../../../../../redux/User/SellerProfiles/actions';
import Routes from '../../../../../navigation/NavigationRouter/RouteActions/Routes';
import Colors from '../../../../../themes/Colors';
import { oneButtonAlert } from '../../../../../lib/utils/AlertUtils';
import { triggerHapticFeedback } from '../../../../../lib/utils/DeviceUtils';

const SCREEN_WIDTH = Scaled.screen.width;
const SCREEN_HEIGHT = Scaled.screen.height;

const DEFAULT_IMAGE_HEIGHT = SCREEN_HEIGHT * 0.5;
const DEFAULT_IMAGE_WIDTH = SCREEN_WIDTH;
const DEFAULT_IMAGE_BOTTOM = SCREEN_WIDTH * 0.2;
const DEFAULT_IMAGE_CONTAINER_BOTTOM = 0;

const CHECKOUT_IMAGE_HEIGHT = SCREEN_HEIGHT / 5;
const CHECKOUT_IMAGE_WIDTH = SCREEN_WIDTH / 1.5;
const CHECKOUT_IMAGE_BOTTOM =
  ifIphoneX(-Scaled.screen.width * 0.01) || Scaled.screen.width * 0.005;
const CHECKOUT_IMAGE_CONTAINER_BOTTOM =
  ifIphoneX(Scaled.screen.width * 0.45) || Scaled.screen.width * 0.35;

const ORDER_IMAGE_BOTTOM =
  ifIphoneX(-Scaled.screen.width * 0.04) || -Scaled.screen.width * 0.005;
const ORDER_IMAGE_CONTAINER_BOTTOM =
  ifIphoneX(Scaled.screen.width * 0.2) || Scaled.screen.width * 0.16;

const TRANSITION_TO_SELL_ITEM = 1000;
const SOLD_OUT_OFFER_ANIMATION = 300;
const RESET_VIEW_ANIMATION = 500;
export const CLOSE_ANIMATION_DURATION = 500;
const CLOSE_STACK_DELAY = 500;
const ANIMATION_SCROLL_DELAY = 100;

const MIN_PRICE = 20;
const MAX_PRICE = 100000;

const TAB_BAR_BOTTOM_MIN = 0;
const NAV_BAR_TOP_MIN = Scaled.navBarOffset;

const MIN_INPUT = -110;
const MAX_INPUT = 0;
const MIN_OUTPUT = 0.86;
const MAX_OUTPUT = 1;

class BlurredProductDetailsLightBox extends Component {
  constructor(props) {
    super(props);
    this.state = {
      order_id: 0,
      lowestPrice: '0',
      offerPrice: '0',
      productPrice: '0',
      showPriceError: false,
      showPriceConfirmation: false,
      selectedNewProduct: null,
      relatedProductsViewIsNotVisible: true,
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
      showCheckout: false,
      scrollEnabled: false,
      isProductDetailsView: false,
      isHighResPhoto: false,
      animating: false,
      imageContainerBottom: 0,
      imageBottom: 0,

      height: this.props.height,
      width: this.props.width,
      imageHeight: this.props.imageHeight,
      imageWidth: this.props.imageWidth,
      position: {
        x: this.props.x,
        y: this.props.y,
      },
      bottomDetailsOpacity: new Animated.Value(0),
      isSizeModalVisible: false,
    };
    this.opened = false;
    this.currentOffset = 0;
    this.animatedBackground = new Animated.Value(0);
    this.animatableOpacity = new Animated.Value(0);
    this.scrollY = new Animated.Value(0);

    this.onScrollBeginDrag = this.onScrollBeginDrag.bind(this);
    this.keyboardWillHide = this.keyboardWillHide.bind(this);
    this.keyboardWillShow = this.keyboardWillShow.bind(this);
    this.onPressOrder = this.onPressOrder.bind(this);
    this.onPressOffer = this.onPressOffer.bind(this);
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
    this.registerScrollViewRef = this.registerScrollViewRef.bind(this);
    this.registerTopBarRef = this.registerTopBarRef.bind(this);
    this.closeLightBox = this.closeLightBox.bind(this);
    this.registerRootViewRef = this.registerRootViewRef.bind(this);
    this.imageLoading = this.imageLoading.bind(this);
    this.imageLoadingComplete = this.imageLoadingComplete.bind(this);
    this.navigateToSignup = this.navigateToSignup.bind(this);
    this.updateAlreadySoldListing = this.updateAlreadySoldListing.bind(this);
    this.onBrandPress = this.onBrandPress.bind(this);
    this.registerPhotoListRef = this.registerPhotoListRef.bind(this);
    this.toggleSizeSelectionModal = this.toggleSizeSelectionModal.bind(this);

    FastImage.preload(
      [{ uri: this.props.product.photos_iphone[0] }],
      this.imageLoading,
      this.imageLoadingComplete,
    );

    this.photoListRef = { scrollTo: () => {} };

    Navigation.events().bindComponent(this);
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
    Answers.logContentView(
      this.props.product.name,
      this.props.product.subcategory.name,
      `${this.props.product.id}`,
    );

    this.checkIfViewedPage();
    this.refreshProduct();
    if (this.props.authenticated) {
      this.updateViewCount();
      this.props.dispatch(refreshTokensIfNecessary());
    }
  }

  componentWillUpdate() {
    if (this.state.showPriceConfirmation) {
      return LayoutAnimation.configureNext(checkoutAnimation(500));
    } else if (this.state.showCheckout) {
      return LayoutAnimation.configureNext(checkoutAnimation(700));
    } else if (this.props.isNotBlurredLightbox) {
      return LayoutAnimation.configureNext(lightSpringAnimation);
    }
    return LayoutAnimation.configureNext(lightSpringAnimation);
  }

  componentWillUnmount() {
    LayoutAnimation.configureNext(null);
    this.keyboardWillShowListener.remove();
    this.keyboardWillHideListener.remove();
  }

  imageLoading() {
    // TODO show indicator maybe for loading
  }

  imageLoadingComplete() {
    this.setState({ isHighResPhoto: true });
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

  onScroll() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      {
        listener: event => this.animateView(event),
      },
    );
  }

  animateToFullView() {
    this.opened = true;
    setTimeout(() => {
      this.setState({
        isProductDetailsView: true,
        imageBottom: DEFAULT_IMAGE_BOTTOM,
        position: {
          x: 0,
          y: 0,
        },
        height: SCREEN_HEIGHT,
        width: SCREEN_WIDTH,
        imageHeight: DEFAULT_IMAGE_HEIGHT,
        imageWidth: SCREEN_WIDTH,
      });
      Animated.spring(this.animatableOpacity, {
        toValue: 1,
      }).start();
      Animated.timing(this.animatedBackground, {
        toValue: 1,
      }).start();

      setTimeout(() => {
        this.setState({ scrollEnabled: true });
      }, RESET_VIEW_ANIMATION);
    }, 200);
  }

  async refreshProduct() {
    const { dispatch, product } = this.props;
    this.setState({ loading: true });
    try {
      const listings = await dispatch(getCheapestListings(product.id));
      this.setState({ listings });
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
    }

    this.showLowestPrice();
    if (this.props.showSizeList) {
      this.toggleSizeSelectionModal();
    }

    this.setState({ loading: false });
  }

  toggleSizeSelectionModal() {
    this.setState({ isSizeModalVisible: !this.state.isSizeModalVisible });
  }

  showLowestPrice() {
    const { listings } = this.state;

    listings.sort((a, b) => a.asking_price > b.asking_price);

    const lowestPrice =
      listings.length > 0 ? `$${listings[0].asking_price}` : 'SOLD OUT';

    this.setState({ lowestPrice });
  }

  async checkIfViewedPage() {
    // TODO create check to determine
    // const hasSeen = await AsyncStorage.getItem('hasSeenProductsPage');
    // if (hasSeen !== null) {
    //   return;
    // }
    this.setState({ hasSeenProductsPage: false });
    // AsyncStorage.setItem('hasSeenProductsPage', 'true');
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
      reportError(err);
    }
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
      return this.state.offerPrice <= 19 || this.state.offerPrice >= 100001;
    }
    return false;
  }

  priceConfirmed() {
    if (this.priceInputDisabled()) return;
    Keyboard.dismiss();

    const NUMBER_OF_ITEMS = 1;
    const price = this.state.offerSelected
      ? this.state.offerPrice
      : this.state.selectedNewProduct.asking_price;

    Answers.logStartCheckout(price, NUMBER_OF_ITEMS, 'USD', {
      itemName: this.props.product.name,
      subcategory: this.props.product.subcategory.name,
    });
    this.setState({ showCheckout: true });
  }

  // ANIMATIONS
  closeLightBox() {
    this.animateLightboxToClose();
  }

  async animateLightboxToClose() {
    this.setState({ isProductDetailsView: true });
    if (this.state.scrollEnabled && this.opened) {
      if (this.photoListRef) {
        this.photoListRef.scrollTo({ x: 0, y: 0, animated: false });
      }
      await this.setState({ scrollEnabled: false });
      this.opened = false;
      this.scrollView.scrollTo({ x: 0, y: 0 });
      await this.setState({
        isOrderConfirmed: false,
      });

      Animated.timing(this.animatableOpacity, {
        toValue: 0,
        duration: 100,
      }).start();

      Animated.timing(this.animatedBackground, {
        toValue: 0,
      }).start();

      this.setState({
        position: {
          x: this.props.x,
          y: this.props.y,
        },
        height: this.props.height,
        width: this.props.width,
        imageHeight: this.props.imageHeight,
        imageWidth: this.props.imageWidth,
        imageContainerBottom: 0,
        imageBottom: 0,
      });

      setTimeout(() => {
        this.scrollView.scrollTo({ x: 0, y: 0 });
      }, ANIMATION_SCROLL_DELAY);

      setTimeout(async () => {
        await this.setState({ isProductDetailsView: false });
      }, 150);

      setTimeout(async () => {
        const isDown = true;

        await this.props.dispatch(
          animateProductFeed(TAB_BAR_BOTTOM_MIN, NAV_BAR_TOP_MIN, isDown),
        );
        Navigation.dismissOverlay(this.props.componentId);
        Navigation.setDefaultOptions({
          topBar: {
            visible: false,
          },
          layout: {
            backgroundColor: Colors.white,
          },
        });
      }, CLOSE_ANIMATION_DURATION);
    }
  }

  animateBottom(event) {
    const {
      showPriceConfirmation,
      relatedProductsViewIsNotVisible,
    } = this.state;
    const { contentOffset } = event.nativeEvent;

    if (
      !showPriceConfirmation &&
      relatedProductsViewIsNotVisible &&
      contentOffset.y > 280
    ) {
      this.setState({
        relatedProductsViewIsNotVisible: false,
        isMounted: true,
        hasSeenProductsPage: true,
      });
      Animated.timing(this.state.bottomDetailsOpacity, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    }
  }

  navigateToSellItem(item) {
    this.closeLightBox();
    setTimeout(() => {
      Navigation.push(this.props.previousComponentId, {
        component: {
          name: Routes.SellItemSizes,
          passProps: {
            ...item,
          },
          options: {
            bottomTabs: { visible: false },
          },
        },
      });
    }, TRANSITION_TO_SELL_ITEM);
  }

  onBrandPress() {
    this.closeLightBox();
    setTimeout(() => {
      Navigation.push(this.props.previousComponentId, {
        component: {
          name: Routes.BrandScreen,
          passProps: {
            item: this.props.product.brand,
          },
          options: {
            bottomTabs: { visible: false },
          },
        },
      });
    }, TRANSITION_TO_SELL_ITEM);
  }

  navigateToSignup() {
    this.closeLightBox();
    setTimeout(() => {
      Navigation.push(this.props.previousComponentId, {
        component: {
          name: Routes.SignUpScreen,
        },
      });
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

  togglePriceConfirmation(selectedNewProduct) {
    if (this.photoListRef) {
      this.photoListRef.scrollTo({ x: 0, y: 0, animated: true });
    }
    const { isOrderConfirmed } = this.state;
    if (isOrderConfirmed) return;
    const productPrice = selectedNewProduct.asking_price;
    this.scrollView.scrollTo({ x: 0, y: 0 });
    this.setState(
      {
        scrollEnabled: false,
        selectedNewProduct: {
          ...selectedNewProduct,
          product: this.props.product,
        },
        productPrice: productPrice === 'SOLD OUT' ? '' : `${productPrice}`,
      },
      () => {
        const COMPLETE_SCROLL = 300;

        setTimeout(async () => {
          await this.setState({
            showPriceConfirmation: true,
            resetSelectedOffer: true,
          });
          this.setState({
            imageContainerBottom: CHECKOUT_IMAGE_CONTAINER_BOTTOM,
            imageBottom: CHECKOUT_IMAGE_BOTTOM,
            imageHeight: CHECKOUT_IMAGE_HEIGHT,
            imageWidth: CHECKOUT_IMAGE_WIDTH,
          });
        }, COMPLETE_SCROLL);
      },
    );
  }

  async hidePriceConfirmation() {
    this.state.scrollEnabled = true;
    await this.setState({
      showPriceConfirmation: false,
      showPriceError: false,
      resetSelectedOffer: false,
    });

    this.setState({
      imageContainerBottom: DEFAULT_IMAGE_CONTAINER_BOTTOM,
      imageBottom: DEFAULT_IMAGE_BOTTOM,
      imageHeight: DEFAULT_IMAGE_HEIGHT,
      imageWidth: DEFAULT_IMAGE_WIDTH,
    });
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

  hideCheckout(revertToDetails = false) {
    if (!this.state.isNavbarClickable) return;
    this.setState({ showCheckout: false });
    if (revertToDetails) {
      this.hidePriceConfirmation();
      this.refreshProduct();
    }
  }

  toggleOrderConfirmed() {
    this.setState({ isOrderConfirmed: !this.state.isOrderConfirmed });
  }

  presentOrderConfirmed(orderId) {
    this.setState({
      isOrderConfirmed: !this.state.isOrderConfirmed,
      order_id: orderId,
    });

    this.setState({
      imageContainerBottom: ORDER_IMAGE_CONTAINER_BOTTOM,
      imageBottom: ORDER_IMAGE_BOTTOM,
    });
  }

  async dismissOrderDetails() {
    await this.setState({ isOrderConfirmed: false, scrollEnabled: true });
    await this.setState({ showCheckout: false });
    this.hidePriceConfirmation();
    setTimeout(this.closeLightBox, CLOSE_STACK_DELAY);
  }

  toggleNavbar() {
    this.setState({ isNavbarClickable: !this.state.isNavbarClickable });
  }

  toggleCouponModal() {
    this.setState({ showCouponModal: !this.state.showCouponModal });
  }

  registerScrollViewRef(ref) {
    this.scrollView = ref;
  }

  registerTopBarRef(ref) {
    this.topToolBar = ref;
  }

  registerRootViewRef(ref) {
    this.rootView = ref;
  }

  registerPhotoListRef(ref) {
    this.photoListRef = ref;
  }

  // RENDER UI
  renderDetails() {
    if (!this.state.animating) {
      return (
        <MiddleDetails
          product={this.props.product}
          showPriceConfirmation={this.state.showPriceConfirmation}
          listingSelected={this.listingSelected}
          toggleCheckout={this.toggleCheckout}
          componentId={this.props.componentId}
          navigateToSellItem={this.navigateToSellItem}
          createOffer={this.createOffer}
          navigateToSignup={this.navigateToSignup}
          hasSeenProductsPage={this.state.hasSeenProductsPage}
          listings={this.state.listings}
          loading={this.state.loading}
          fetchHighestOffer={this.fetchHighestOffer}
          resetSelectedOffer={this.state.resetSelectedOffer}
          toggleSizeSelectionModal={this.toggleSizeSelectionModal}
          lowestPrice={this.state.lowestPrice}
          isSizeModalVisible={this.state.isSizeModalVisible}
        />
      );
    }
    return <View />;
  }

  renderBottomView() {
    const { product } = this.props;
    const { last_sold_at: lastSoldPrice } = product;
    const { brand_id: brandID, subcategory_id: subcategoryId } = product;
    return (
      <BottomDetails
        lastSoldPrice={lastSoldPrice}
        showPriceConfirmation={this.state.showPriceConfirmation}
        brandId={brandID}
        componentId={this.props.componentId}
        subcategoryId={subcategoryId}
        height={SCREEN_HEIGHT}
        bottomDetailsOpacity={this.state.bottomDetailsOpacity}
        disableScrolling={this.disableScrolling}
        enableScrolling={this.enableScrolling}
        isMounted={this.state.isMounted}
        productId={this.props.product.id}
      />
    );
  }

  updateAlreadySoldListing(listing) {
    this.setState({
      selectedNewProduct: { ...listing, product: this.props.product },
    });
  }

  renderCheckoutDetails() {
    const { offerPrice, offerSelected } = this.state;
    if (this.state.showCheckout) {
      return (
        <CheckoutDetails
          showCheckout={this.state.showCheckout}
          toggleCheckoutModal={this.hideCheckout}
          product={this.props.product}
          listing={this.state.selectedNewProduct}
          updateAlreadySoldListing={this.updateAlreadySoldListing}
          isOrderConfirmed={this.state.isOrderConfirmed}
          hideOrderConfirmed={this.toggleOrderConfirmed}
          presentOrderConfirmed={this.presentOrderConfirmed}
          showCouponModal={this.state.showCouponModal}
          closeModal={this.toggleCouponModal}
          offerSelected={this.state.offerSelected}
          price={
            offerSelected
              ? offerPrice
              : this.state.selectedNewProduct.asking_price
          }
          toggleNavbar={this.toggleNavbar}
        />
      );
    }
    return null;
  }

  renderTopBar() {
    const { name, id, brand } = this.props.product;
    const { logo_circle: logoCircle } = brand;
    if (!this.state.animating) {
      return (
        <TopToolBar
          showCheckout={this.state.showCheckout}
          showPriceConfirmation={this.state.showPriceConfirmation}
          ref={this.registerTopBarRef}
          id={id}
          name={name}
          opened={this.opened}
          isOrderConfirmed={this.state.isOrderConfirmed}
          closeLightBox={this.closeLightBox}
          animatableOpacity={this.animatableOpacity}
          hideCheckout={this.hideCheckout}
          hidePriceConfirmation={this.hidePriceConfirmation}
          presentCouponModal={this.toggleCouponModal}
          dismissOrderDetails={this.dismissOrderDetails}
          order_id={this.state.order_id}
          offerSelected={this.state.offerSelected}
          brandLogo={logoCircle}
          clickable={this.state.isNavbarClickable}
          onBrandPress={this.onBrandPress}
        >
          <PinAndShareButton productID={id} productName={name} />
        </TopToolBar>
      );
    }
    return <View />;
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

  animateView(event) {
    if (this.currentOffset !== 0) return;
    this.animateBottom(event);

    if (event.nativeEvent.contentOffset.y < -100) {
      if (this.state.animating === true) return;
      triggerHapticFeedback();
      this.animateLightboxToClose();
    }
  }

  onScrollBeginDrag(event) {
    this.currentOffset = event.nativeEvent.contentOffset.y;
  }

  componentDidAppear() {
    this.animateToFullView();
  }

  renderAnimation() {
    return {
      transform: [
        {
          scaleX: this.scrollY.interpolate({
            inputRange: [MIN_INPUT, MAX_INPUT],
            outputRange: [MIN_OUTPUT, MAX_OUTPUT],
            extrapolate: 'clamp',
          }),
        },
        {
          scaleY: this.scrollY.interpolate({
            inputRange: [MIN_INPUT, MAX_INPUT],
            outputRange: [MIN_OUTPUT, MAX_OUTPUT],
            extrapolate: 'clamp',
          }),
        },
      ],
    };
  }

  render() {
    const { productPrice, offerPrice, offerSelected } = this.state;
    return (
      <Animated.View style={[styles.absoluteBackgroundContainer]}>
        <Animated.View
          style={[
            styles.blurredBackground,
            { opacity: this.animatedBackground },
          ]}
        />
        <Animated.View
          style={[
            styles.container,
            {
              height: this.state.height,
              width: this.state.width,
              top: this.state.position.y,
              left: this.state.position.x,
            },
          ]}
          ref={this.registerRootViewRef}
          useNativeDriver
        >
          {this.renderModals()}
          <ScrollView
            keyboardShouldPersistTaps="handled"
            style={styles.scrollContainer}
            contentInsetAdjustmentBehavior="never"
            scrollEnabled={this.state.scrollEnabled}
            ref={this.registerScrollViewRef}
            onScrollBeginDrag={this.onScrollBeginDrag}
            onScroll={this.onScroll()}
            onMomentumScrollBegin={this.animateBottom}
            automaticallyAdjustContentInsets={false}
            scrollEventThrottle={16}
            pagingEnabled
            showsVerticalScrollIndicator={false}
          >
            <Animated.View
              style={[styles.topViewContainer, this.renderAnimation()]}
            >
              {this.renderTopBar()}
              <View style={styles.separator} />
              {!this.state.offerInputFocused && (
                <ProductImageDetails
                  showPriceConfirmation={this.state.showPriceConfirmation}
                  product={this.props.product}
                  opened={this.opened}
                  listing={this.state.selectedNewProduct}
                  imageHeight={this.state.imageHeight}
                  height={this.state.height}
                  imageWidth={this.state.imageWidth}
                  width={this.state.width}
                  isOrderConfirmed={this.state.isOrderConfirmed}
                  price={offerSelected ? offerPrice : productPrice}
                  highestOffer={this.state.highestOffer}
                  backgroundColor="rgba(0, 0, 0, 0)"
                  imageBottom={this.state.imageBottom}
                  imageContainerBottom={this.state.imageContainerBottom}
                  isProductDetailsView={this.state.isProductDetailsView}
                  isHighResPhoto={this.state.isHighResPhoto}
                  isUniqueLightBox={this.props.isUniqueLightBox}
                  registerPhotoListRef={this.registerPhotoListRef}
                />
              )}

              {this.opened && this.renderCheckoutDetails()}
              {this.opened && this.renderPriceConfirmation()}
              {this.renderDetails()}
            </Animated.View>
            {this.renderBottomView()}
          </ScrollView>
        </Animated.View>
      </Animated.View>
    );
  }
}

BlurredProductDetailsLightBox.propTypes = {
  sellerProfile: PropTypes.shape({ id: PropTypes.number.isRequired })
    .isRequired,
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    brand: PropTypes.shape({
      logo_circle: PropTypes.string.isRequired,
    }),
    subcategory: PropTypes.shape({
      name: PropTypes.string.isRequired,
    }).isRequired,
    photos_iphone: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  dispatch: PropTypes.func.isRequired,
  x: PropTypes.number,
  y: PropTypes.number,
  height: PropTypes.number,
  width: PropTypes.number,
  showSizeList: PropTypes.bool,
  componentId: PropTypes.string.isRequired,
  previousComponentId: PropTypes.string.isRequired,
  imageWidth: PropTypes.number.isRequired,
  imageHeight: PropTypes.number.isRequired,
  isNotBlurredLightbox: PropTypes.bool,
  authenticated: PropTypes.bool.isRequired,
  isUniqueLightBox: PropTypes.bool,
};

BlurredProductDetailsLightBox.defaultProps = {
  showSizeList: false,
  height: 0,
  width: 0,
  x: 0,
  y: 0,
  isNotBlurredLightbox: false,
  isUniqueLightBox: false,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

const mapStateToProps = state => ({
  authenticated: state.core.authenticated,
  sellerProfile: state.user.sellerProfile,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(BlurredProductDetailsLightBox);
