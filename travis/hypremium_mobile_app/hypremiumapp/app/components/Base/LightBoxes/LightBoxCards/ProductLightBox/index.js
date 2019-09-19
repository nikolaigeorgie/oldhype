import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import {
  trackScreenEvent,
  GA_CATEGORIES,
  GA_ACTIONS,
} from '../../../../../lib/GoogleAnalytics/index';
import { updateUserFavorites } from '../../../../../redux/User/Data/actions';
import { Scaled } from '../../../../../themes/index';
import ProductLightBoxView from './ProductLightBoxView/index';

const FAVORITE_ANIMATION_SPEED = 500;

class ProductLightBox extends PureComponent {
  constructor(props) {
    super(props);
    this.opacity = new Animated.Value(0);
    this.favoriting = false;
    this.lastPress = 0;
    this.animate = false;
    this.showProductDetails = this.showProductDetails.bind(this);
    this.registerLightBoxRef = this.registerLightBoxRef.bind(this);
    this.navigateToProductDetails = this.navigateToProductDetails.bind(this);
  }

  registerLightBoxRef(ref) {
    this.lighbox = ref;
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
    if (this.props.isDisabled) return;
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
      if (!isProductDetailsView) {
        this.lighbox.measureLayout(showSizeList);
      }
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
    return NavigationActions.productDetailsLightBox(product);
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
      <ProductLightBoxView
        height={height}
        width={width}
        bottom={bottom}
        product={product}
        opacity={this.opacity}
        photo={this.renderPhotos(product)}
        showProductDetails={this.showProductDetails}
        ref={this.registerLightBoxRef}
        navigateToProductDetails={this.navigateToProductDetails}
        isFeature={this.props.isFeature}
      />
    );
  }
}

ProductLightBox.propTypes = {
  product: PropTypes.shape({
    name: PropTypes.string.isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    photos: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    listings: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.number.isRequired,
      }),
    ),
    id: PropTypes.number.isRequired,
  }).isRequired,
  height: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  width: PropTypes.number,
  bottom: PropTypes.number,
  isProductDetailsView: PropTypes.bool,
  isRelatedProducts: PropTypes.bool,
  dispatch: PropTypes.func.isRequired,
  uuid: PropTypes.string.isRequired,
  isDisabled: PropTypes.bool,
  favoriteIds: PropTypes.arrayOf(PropTypes.number),
  isFeature: PropTypes.bool,
};

ProductLightBox.defaultProps = {
  bottom: 0,
  height: Scaled.screen.width / 2.2,
  width: Scaled.screen.width / 2.3,
  isProductDetailsView: false,
  isRelatedProducts: false,
  isDisabled: false,
  favoriteIds: [],
  isFeature: false,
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
)(ProductLightBox);
