import React, { PureComponent } from 'react';
import { Animated, View } from 'react-native';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import {
  trackScreenEvent,
  GA_CATEGORIES,
  GA_ACTIONS,
} from '../../../../../lib/GoogleAnalytics/index';
import { updateUserFavorites } from '../../../../../redux/User/Data/actions';
import { Scaled, Colors } from '../../../../../themes/index';
import BlurredProductLightBoxView from './Views/index';
import { animateProductFeed } from '../../../../../redux/Styles/actions';

const FAVORITE_ANIMATION_SPEED = 500;
const TAB_BAR_BOTTOM_MAX = -130;
const NAV_BAR_TOP_MAX = -100;

class BlurredProductLightBox extends PureComponent {
  constructor(props) {
    super(props);
    this.opacity = new Animated.Value(0);
    this.scaleX = new Animated.Value(1);
    this.scaleY = new Animated.Value(1);
    this.favoriting = false;
    this.lastPress = 0;
    this.animate = false;
    this.product = {};
    this.showProductDetails = this.showProductDetails.bind(this);
    this.registerLightBoxRef = this.registerLightBoxRef.bind(this);
    this.navigateToProductDetails = this.navigateToProductDetails.bind(this);
    this.onPressIn = this.onPressIn.bind(this);
    this.onPressIn = this.onPressIn.bind(this);
    this.onPressOut = this.onPressOut.bind(this);
    this.setProductDetails = this.setProductDetails.bind(this);
  }

  onPressIn(showSizeList) {
    if (this.props.isProductDetailsView) return;

    if (showSizeList !== true) {
      showSizeList = false;
    }
    this.lighbox.measureLayout(showSizeList);
  }

  onPressOut() {
    if (this.props.isProductDetailsView) return;
    Animated.parallel([
      Animated.spring(this.scaleX, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(this.scaleY, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }

  setProductDetails(product) {
    this.product = product;
    Animated.parallel([
      Animated.spring(this.scaleX, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(this.scaleY, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }

  favoriteItem() {
    const {
      uuid,
      dispatch,
      product: { id },
    } = this.props;
    dispatch(updateUserFavorites(uuid, id));
    Animated.sequence([
      Animated.parallel([
        Animated.timing(this.opacity, {
          toValue: 1,
          duration: FAVORITE_ANIMATION_SPEED,
        }),
      ]),
      Animated.parallel([
        Animated.timing(this.opacity, {
          toValue: 0,
          duration: FAVORITE_ANIMATION_SPEED,
        }),
      ]),
    ]).start(() => {
      this.favoriting = false;
    });
  }

  async showProductDetails(showSizeList) {
    if (this.props.isProductDetailsView) return;

    if (showSizeList !== true) {
      showSizeList = false;
    }

    const { isProductDetailsView } = this.props;
    const time = new Date().getTime();
    const delta = time - this.lastPress;

    const DOUBLE_PRESS_DELAY = 800;
    if (delta < DOUBLE_PRESS_DELAY) {
      if (!isProductDetailsView) {
        NavigationActions.pop();
        const { product, favoriteIds } = this.props;
        if (this.favoriting || favoriteIds.includes(product.id)) return;
        this.favoriting = true;
        this.animate = true;
        ReactNativeHapticFeedback.trigger('impactLight', true);
        this.favoriteItem();
        return;
      }
    } else {
      this.navigateToProductDetails(this.product);
    }
    this.lastPress = time;
  }

  navigateToProductDetails(product) {
    const { viewPressed: category } = GA_CATEGORIES;
    const { viewProductDetail: action } = GA_ACTIONS;
    const payload = {
      label: this.props.product.name,
    };
    trackScreenEvent(category, action, payload);
    const { isRelatedProducts } = this.props;
    if (isRelatedProducts) {
      return NavigationActions.relatedProducts({
        ...product,
        isRelatedProducts,
      });
    }
    const isDown = false;
    this.props.dispatch(
      animateProductFeed(TAB_BAR_BOTTOM_MAX, NAV_BAR_TOP_MAX, isDown),
    );
    return NavigationActions.blurredProductDetailsLightBox(product);
  }

  registerLightBoxRef(ref) {
    this.lighbox = ref;
  }

  renderPhotos(product) {
    if (this.props.isProductDetailsView) {
      return product.photos[0];
    }
    return product.photos_thumb[0];
  }

  render() {
    const { height, width, bottom, product } = this.props;
    return (
      <BlurredProductLightBoxView
        height={height}
        width={width}
        imageHeight={this.props.imageHeight}
        imageWidth={this.props.imageWidth}
        bottom={bottom}
        product={product}
        opacity={this.opacity}
        photo={this.renderPhotos(product)}
        ref={this.registerLightBoxRef}
        onPressIn={this.onPressIn}
        onPressOut={this.onPressOut}
        showProductDetails={this.showProductDetails}
        setProductDetails={this.setProductDetails}
        scaleX={this.scaleX}
        scaleY={this.scaleY}
        style={this.props.style}
        backgroundColor={this.props.backgroundColor}
      >
        {this.props.children}
      </BlurredProductLightBoxView>
    );
  }
}

BlurredProductLightBox.propTypes = {
  product: PropTypes.shape({
    name: PropTypes.string.isRequired,
    photos: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    listings: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.number.isRequired,
      }),
    ),
    id: PropTypes.number.isRequired,
  }).isRequired,
  height: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]),
  width: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]),
  imageHeight: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]),
  imageWidth: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]),
  bottom: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]),
  isProductDetailsView: PropTypes.bool,
  isRelatedProducts: PropTypes.bool,
  dispatch: PropTypes.func.isRequired,
  uuid: PropTypes.string.isRequired,
  favoriteIds: PropTypes.arrayOf(PropTypes.number),
  backgroundColor: PropTypes.string,
  style: PropTypes.oneOfType([
    PropTypes.arrayOf(
      PropTypes.objectOf(
        PropTypes.oneOfType([
          PropTypes.string,
          PropTypes.number,
          PropTypes.objectOf(
            PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
          ),
        ]),
      ),
    ),
    PropTypes.objectOf(
      PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    ),
  ]),
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
};

BlurredProductLightBox.defaultProps = {
  bottom: 0,
  height: Scaled.screen.width * 0.59,
  width: Scaled.screen.width * 0.425,
  imageHeight: Scaled.screen.width * 0.5,
  imageWidth: Scaled.screen.width * 0.3,
  isProductDetailsView: false,
  isRelatedProducts: false,
  favoriteIds: [],
  backgroundColor: Colors.white,
  style: {},
  children: <View />,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
  favoriteIds: state.user.data.favoriteIds,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
  null,
  { withRef: true },
)(BlurredProductLightBox);
