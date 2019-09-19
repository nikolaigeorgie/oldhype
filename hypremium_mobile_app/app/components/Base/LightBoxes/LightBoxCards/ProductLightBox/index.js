import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import {
  trackScreenEvent,
  GA_CATEGORIES,
  GA_ACTIONS,
} from '../../../../../lib/GoogleAnalytics/index';
import { Scaled } from '../../../../../themes/index';
import ProductLightBoxView from './ProductLightBoxView/index';
import Routes from '../../../../../navigation/NavigationRouter/RouteActions/Routes';

class ProductLightBox extends PureComponent {
  constructor(props) {
    super(props);

    this.animate = false;
    this.opacity = new Animated.Value(0);
    this.showProductDetails = this.showProductDetails.bind(this);
    this.registerLightBoxRef = this.registerLightBoxRef.bind(this);
    this.navigateToProductDetails = this.navigateToProductDetails.bind(this);
  }

  registerLightBoxRef(ref) {
    this.lighbox = ref;
  }

  async showProductDetails(showSizeList) {
    if (this.props.isDisabled) return;
    let isShowSizeList = showSizeList;
    if (showSizeList !== true) {
      isShowSizeList = false;
    }
    const { isProductDetailsView } = this.props;
    if (!isProductDetailsView) {
      this.lighbox.measureLayout(isShowSizeList);
    }
  }

  navigateToProductDetails(product) {
    const { viewPressed: category } = GA_CATEGORIES;
    const { viewProductDetail: action } = GA_ACTIONS;
    const payload = {
      label: this.props.product.name,
    };
    trackScreenEvent(category, action, payload);

    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: 'transparent',
      },
    });

    return Navigation.showOverlay({
      component: {
        name: Routes.BlurredProductDetailsLightBox,
        passProps: {
          ...product,
          isNotBlurredLightbox: true,
          previousComponentId: this.props.componentId,
        },
        options: {
          overlay: {
            interceptTouchOutside: true,
          },
        },
      },
    });
  }

  render() {
    const { imageHeight, imageWidth, bottom, product } = this.props;
    return (
      <ProductLightBoxView
        imageHeight={imageHeight}
        imageWidth={imageWidth}
        bottom={bottom}
        product={product}
        opacity={this.opacity}
        photo={this.props.photo}
        showProductDetails={this.showProductDetails}
        ref={this.registerLightBoxRef}
        navigateToProductDetails={this.navigateToProductDetails}
        isFeature={this.props.isFeature}
        opened={this.props.opened}
        index={this.props.index}
        isProductDetailsView={this.props.isProductDetailsView}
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
  imageHeight: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  imageWidth: PropTypes.number,
  bottom: PropTypes.number,
  isProductDetailsView: PropTypes.bool,
  isDisabled: PropTypes.bool,
  isFeature: PropTypes.bool,
  componentId: PropTypes.string,
  photo: PropTypes.string.isRequired,
  opened: PropTypes.bool,
  index: PropTypes.number,
};

ProductLightBox.defaultProps = {
  bottom: 0,
  imageHeight: Scaled.screen.width * 0.5,
  imageWidth: Scaled.screen.width * 0.3,
  isProductDetailsView: false,
  isDisabled: false,
  isFeature: false,
  componentId: '',
  opened: false,
  index: 0,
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
