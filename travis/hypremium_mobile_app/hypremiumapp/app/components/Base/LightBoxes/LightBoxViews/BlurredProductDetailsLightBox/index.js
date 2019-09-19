import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
  View,
  ScrollView,
  LayoutAnimation,
  AsyncStorage,
  Keyboard,
  Animated,
} from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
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
import { springAnimation } from '../../../../../lib/utils/AnimationUtils';
import { Scaled } from '../../../../../themes';
import { getHighestOffer } from '../../../../../redux/Inventory/Offers/actions';
import { animateProductFeed } from '../../../../../redux/Styles/actions';
import {
  refreshTokensIfNecessary,
  updateSellerProfile,
} from '../../../../../redux/User/SellerProfiles/actions';
import { refreshSellerInfo } from '../../../../../lib/AmplifyUtils';

const SCREEN_WIDTH = Scaled.screen.width;
const SCREEN_HEIGHT = Scaled.screen.height;

const DEFAULT_IMAGE_HEIGHT = SCREEN_HEIGHT / 1.4;
const DEFAULT_IMAGE_WIDTH = SCREEN_WIDTH;
const DEFAULT_IMAGE_BOTTOM = Scaled.screen.width * 0.1;
const DEFAULT_IMAGE_CONTAINER_BOTTOM = 0;

const CHECKOUT_IMAGE_HEIGHT = SCREEN_HEIGHT / 5;
const CHECKOUT_IMAGE_WIDTH = SCREEN_WIDTH / 1.5;
const CHECKOUT_IMAGE_BOTTOM =
  ifIphoneX(Scaled.screen.width * 0.36) || Scaled.screen.width * 0.3;
const CHECKOUT_IMAGE_CONTAINER_BOTTOM =
  ifIphoneX(Scaled.screen.width * 0.45) || Scaled.screen.width * 0.35;

const ORDER_IMAGE_BOTTOM =
  ifIphoneX(Scaled.screen.width * 0.34) || Scaled.screen.width * 0.26;
const ORDER_IMAGE_CONTAINER_BOTTOM =
  ifIphoneX(Scaled.screen.width * 0.2) || Scaled.screen.width * 0.16;

const TRANSITION_TO_SELL_ITEM = 1000;
const SOLD_OUT_OFFER_ANIMATION = 300;
const RESET_VIEW_ANIMATION = 500;
const POP_AFTER_CLOSE_ANIMATION = 500;
const CLOSE_STACK_DELAY = 500;
const ANIMATION_SCROLL_DELAY = 100;

const MIN_PRICE = 20;
const MAX_PRICE = 10000;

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
      offerPrice: '0',
      productPrice: '0',
      showPriceError: false,
      showPriceConfirmation: false,
      selectedNewProduct: null,
      priceTrendViewIsNotVisible: true,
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
      animating: false,
    };
    this.opened = false;
    this.currentOffset = 0;
    this.animatedBackground = new Animated.Value(1);
    this.animatableOpacity = new Animated.Value(0);
    this.width = new Animated.Value(this.props.width);
    this.height = new Animated.Value(this.props.height);
    this.imageHeight = new Animated.Value(this.props.imageHeight);
    this.imageWidth = new Animated.Value(this.props.imageWidth);
    this.position = {
      x: new Animated.Value(this.props.x),
      y: new Animated.Value(this.props.y),
    };
    this.imageBottom = new Animated.Value(0);
    this.imageContainerBottom = new Animated.Value(0);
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
    this.registerMiddleDetailsRef = this.registerMiddleDetailsRef.bind(this);
    this.registerBottomDetailsRef = this.registerBottomDetailsRef.bind(this);
    this.registerScrollViewRef = this.registerScrollViewRef.bind(this);
    this.registerTopBarRef = this.registerTopBarRef.bind(this);
    this.closeLightBox = this.closeLightBox.bind(this);
    this.registerRootViewRef = this.registerRootViewRef.bind(this);
    this.imageLoading = this.imageLoading.bind(this);
    this.imageLoadingComplete = this.imageLoadingComplete.bind(this);
    this.handleTokenRefresh = this.handleTokenRefresh.bind(this);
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
    this.props.dispatch(refreshTokensIfNecessary(this.handleTokenRefresh));
  }

  componentWillUpdate() {
    LayoutAnimation.configureNext(springAnimation);
  }

  async componentDidUpdate(prevProps) {
    if (
      (prevProps.sellerStatus === 'pending' || !prevProps.sellerStatus) &&
      this.props.sellerStatus === 'approved'
    ) {
      await this.props.dispatch(
        refreshTokensIfNecessary(this.handleTokenRefresh),
      );
    }
  }

  componentWillUnmount() {
    LayoutAnimation.configureNext(null);
    this.setState({ showCheckout: false });
    this.keyboardWillShowListener.remove();
    this.keyboardWillHideListener.remove();
  }

  imageLoading() {
    // TODO show indicator maybe for loading
  }

  imageLoadingComplete() {
    this.setState({ isProductDetailsView: true });
  }

  async handleTokenRefresh() {
    const { id } = this.props.sellerProfile;
    await Promise.all([
      this.props.dispatch(updateSellerProfile(id, true)),
      this.props.dispatch(refreshSellerInfo()),
    ]);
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
    Animated.parallel([
      Animated.spring(this.position.x, {
        toValue: 0,
        useAnimatedDriver: true,
      }),

      Animated.spring(this.position.y, {
        toValue: 0,
        useAnimatedDriver: true,
      }),

      Animated.spring(this.height, {
        toValue: SCREEN_HEIGHT,
        useAnimatedDriver: true,
      }),

      Animated.spring(this.width, {
        toValue: SCREEN_WIDTH,
        useAnimatedDriver: true,
      }),
      Animated.spring(this.imageHeight, {
        toValue: DEFAULT_IMAGE_HEIGHT,
        useAnimatedDriver: true,
      }),
      Animated.spring(this.imageWidth, {
        toValue: SCREEN_WIDTH,
        useAnimatedDriver: true,
      }),
      Animated.spring(this.imageBottom, {
        toValue: DEFAULT_IMAGE_BOTTOM,
        useAnimatedDriver: true,
      }),
      Animated.spring(this.animatableOpacity, {
        toValue: 1,
      }),
    ]).start();

    setTimeout(() => {
      this.setState({ scrollEnabled: true });
      if (!this.productMiddleDetails) return;
      if (!this.productMiddleDetails.getWrappedInstance().detailsView) return;
      this.productMiddleDetails.getWrappedInstance().detailsView.fadeInUp();
      this.refreshProduct();

      FastImage.preload(
        [{ uri: this.props.product.photos[0] }],
        this.imageLoading,
        this.imageLoadingComplete,
      );
    }, RESET_VIEW_ANIMATION);
  }

  async refreshProduct() {
    if (!this.productMiddleDetails) return;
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
    // TODO recreate with new animations
    // this.setState({
    //   opened: true,
    //   height: SCREEN_HEIGHT,
    //   imageListHeight: DEFAULT_IMAGE_HEIGHT,
    //   width: SCREEN_WIDTH,
    //   position: { x: new Animated.Value(1000), y: new Animated.Value(0) },
    //   opacity: 1,
    //   animatedBackground: 1,
    // });
    //
    // if (!this.productMiddleDetails) return;
    // this.productMiddleDetails.getWrappedInstance().detailsView.fadeInUp();
    //
    // this.setState({ animatableOpacity: 1 });
    // setTimeout(() => {
    //   this.setState({
    //     position: { x: new Animated.Value(0), y: new Animated.Value(0) },
    //   });
    //   this.refreshProduct();
    // }, NORMAL_TRANSITION_ANIMATION);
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

  // ANIMATIONS
  closeLightBox() {
    if (this.props.normalPresentation) {
      this.normallyCloseLightBox();
    } else {
      this.animateLightboxToClose();
    }
  }

  normallyCloseLightBox() {
    // TODO recreate with new animations
    // if (this.scrollEnabled && this.opened) {
    //   this.scrollEnabled = false;
    //   this.opened = false;
    //
    //   this.productMiddleDetails.getWrappedInstance().detailsView.fadeOutDown();
    //   this.scrollView.scrollTo({ x: 0, y: 0 });
    //   setTimeout(() => {
    //     this.showCheckout = false;
    //     this.setState({
    //       opened: false,
    //       showPriceConfirmation: false,
    //       isOrderConfirmed: false,
    //
    //       position: { x: new Animated.Value(1000), y: new Animated.Value(0) },
    //       animatedBackground: 1,
    //     });
    //
    //     setTimeout(() => {
    //       this.setState({ opacity: 0 }, NavigationActions.pop);
    //     }, POP_AFTER_CLOSE_ANIMATION);
    //   }, RESET_VIEW_ANIMATION);
    // }
  }

  async animateLightboxToClose() {
    if (this.state.scrollEnabled && this.opened) {
      await this.setState({ scrollEnabled: false });
      this.showPriceConfirmation = false;
      this.showCheckout = false;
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

      Animated.parallel([
        Animated.spring(this.position.x, {
          toValue: this.props.x,
          useAnimatedDriver: true,
        }),

        Animated.spring(this.position.y, {
          toValue: this.props.y,
          useAnimatedDriver: true,
        }),

        Animated.spring(this.height, {
          toValue: this.props.height,
          useAnimatedDriver: true,
        }),

        Animated.spring(this.width, {
          toValue: this.props.width,
          useAnimatedDriver: true,
        }),
        Animated.spring(this.imageHeight, {
          toValue: this.props.imageHeight,
          useAnimatedDriver: true,
        }),
        Animated.spring(this.imageWidth, {
          toValue: this.props.imageWidth,
          useAnimatedDriver: true,
        }),
        Animated.spring(this.imageBottom, {
          toValue: 0,
          useAnimatedDriver: true,
        }),
        Animated.spring(this.imageContainerBottom, {
          toValue: 0,
          useAnimatedDriver: true,
        }),
      ]).start();

      setTimeout(() => {
        this.scrollView.scrollTo({ x: 0, y: 0 });
      }, ANIMATION_SCROLL_DELAY);

      setTimeout(async () => {
        const isDown = true;
        await this.props.dispatch(
          animateProductFeed(TAB_BAR_BOTTOM_MIN, NAV_BAR_TOP_MIN, isDown),
        );
        NavigationActions.pop();
      }, POP_AFTER_CLOSE_ANIMATION);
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
        setTimeout(async () => {
          await this.setState({
            showPriceConfirmation: true,
            resetSelectedOffer: true,
          });

          Animated.parallel([
            Animated.spring(this.imageHeight, {
              toValue: CHECKOUT_IMAGE_HEIGHT,
              useAnimatedDriver: true,
            }),
            Animated.spring(this.imageWidth, {
              toValue: CHECKOUT_IMAGE_WIDTH,
              useAnimatedDriver: true,
            }),
            Animated.timing(this.imageBottom, {
              toValue: CHECKOUT_IMAGE_BOTTOM,
              duration: 200,
              useAnimatedDriver: true,
            }),
            Animated.timing(this.imageContainerBottom, {
              toValue: CHECKOUT_IMAGE_CONTAINER_BOTTOM,
              duration: 200,
              useAnimatedDriver: true,
            }),
          ]).start();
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

    Animated.parallel([
      Animated.spring(this.imageHeight, {
        toValue: DEFAULT_IMAGE_HEIGHT,
      }),
      Animated.spring(this.imageWidth, {
        toValue: DEFAULT_IMAGE_WIDTH,
        useAnimatedDriver: true,
      }),
      Animated.timing(this.imageBottom, {
        toValue: DEFAULT_IMAGE_BOTTOM,
        duration: 350,
        useAnimatedDriver: true,
      }),
      Animated.timing(this.imageContainerBottom, {
        toValue: DEFAULT_IMAGE_CONTAINER_BOTTOM,
        duration: 350,
        useAnimatedDriver: true,
      }),
    ]).start();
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

  hideCheckout() {
    if (!this.state.isNavbarClickable) return;
    this.setState({ showCheckout: false });
  }

  toggleOrderConfirmed() {
    this.setState({ isOrderConfirmed: !this.state.isOrderConfirmed });
  }

  presentOrderConfirmed(orderId) {
    this.setState({
      isOrderConfirmed: !this.state.isOrderConfirmed,
      order_id: orderId,
    });

    Animated.parallel([
      Animated.spring(this.imageBottom, {
        toValue: ORDER_IMAGE_BOTTOM,
        useAnimatedDriver: true,
      }),
      Animated.spring(this.imageContainerBottom, {
        toValue: ORDER_IMAGE_CONTAINER_BOTTOM,
        useAnimatedDriver: true,
      }),
    ]).start();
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

  registerRootViewRef(ref) {
    this.rootView = ref;
  }

  // RENDER UI
  renderDetails() {
    if (!this.state.animating) {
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
          brandLogo={brand.logo}
          clickable={this.state.isNavbarClickable}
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
      this.setState({ animating: true });
      this.rootView.getNode().measure((fx, fy, width, height) => {
        this.height.setValue(height);
        this.width.setValue(width);
        this.position.x.setValue(fx);
        this.position.y.setValue(fy);
        this.imageBottom.setValue(0);
        this.imageContainerBottom.setValue(0);
        ReactNativeHapticFeedback.trigger('impactLight', true);
        this.animateLightboxToClose();
      });
    }
  }

  onScrollBeginDrag(event) {
    this.currentOffset = event.nativeEvent.contentOffset.y;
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

  disableAnimation() {
    return {
      transform: [
        {
          scaleX: 1,
        },
        {
          scaleY: 1,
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
              height: this.height,
              width: this.width,
              top: this.position.y,
              left: this.position.x,
            },
            this.renderAnimation(),
          ]}
          ref={this.registerRootViewRef}
          useAnimatedDriver
        >
          {this.renderModals()}
          <ScrollView
            keyboardShouldPersistTaps="handled"
            style={[styles.scrollContainer]}
            scrollEnabled={this.state.scrollEnabled}
            ref={this.registerScrollViewRef}
            onScrollBeginDrag={this.onScrollBeginDrag}
            onScroll={this.onScroll()}
            onMomentumScrollBegin={this.animateBottom}
            scrollEventThrottle={16}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.topViewContainer}>
              {this.renderTopBar()}
              <View style={styles.separator} />
              {!this.state.offerInputFocused && (
                <ProductImageDetails
                  showPriceConfirmation={this.state.showPriceConfirmation}
                  product={this.props.product}
                  listing={this.state.selectedNewProduct}
                  imageWidth={this.imageWidth}
                  imageHeight={this.imageHeight}
                  height={this.height}
                  width={this.width}
                  isOrderConfirmed={this.state.isOrderConfirmed}
                  price={offerSelected ? offerPrice : productPrice}
                  highestOffer={this.state.highestOffer}
                  backgroundColor="rgba(0, 0, 0, 0)"
                  imageBottom={this.imageBottom}
                  imageContainerBottom={this.imageContainerBottom}
                  isProductDetailsView={this.state.isProductDetailsView}
                />
              )}

              {this.opened && this.renderCheckoutDetails()}
              {this.opened && this.renderPriceConfirmation()}
              {this.renderDetails()}
            </View>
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
  sellerStatus: PropTypes.string.isRequired,
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    brand: PropTypes.shape({
      logo: PropTypes.string.isRequired,
    }),
    photos: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  dispatch: PropTypes.func.isRequired,
  x: PropTypes.number,
  y: PropTypes.number,
  height: PropTypes.number,
  width: PropTypes.number,
  imageWidth: PropTypes.number.isRequired,
  imageHeight: PropTypes.number.isRequired,
  isRelatedProducts: PropTypes.bool,
  normalPresentation: PropTypes.bool,
  showSizeList: PropTypes.bool,
};

BlurredProductDetailsLightBox.defaultProps = {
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

const mapStateToProps = state => ({
  sellerStatus: state.user.sellerProfile.state,
  sellerProfile: state.user.sellerProfile,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(BlurredProductDetailsLightBox);
