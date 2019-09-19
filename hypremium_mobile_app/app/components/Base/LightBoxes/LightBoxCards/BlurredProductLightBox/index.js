import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import {
  trackScreenEvent,
  GA_CATEGORIES,
  GA_ACTIONS,
} from '../../../../../lib/GoogleAnalytics/index';
import { Scaled, Colors } from '../../../../../themes/index';
import BlurredProductLightBoxView from './Views/index';
import { animateProductFeed } from '../../../../../redux/Styles/actions';
import Routes from '../../../../../navigation/NavigationRouter/RouteActions/Routes';
import { CLOSE_ANIMATION_DURATION } from '../../LightBoxViews/BlurredProductDetailsLightBox';

const TAB_BAR_BOTTOM_MAX = -130;
const NAV_BAR_TOP_MAX = -100;

class BlurredProductLightBox extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isLightBoxCard: !this.props.isProductDetailsView,
    };
    this.opacity = new Animated.Value(0);
    this.scale = new Animated.Value(1);
    this.animate = false;
    this.lightBoxProps = props;
    this.showProductDetails = this.showProductDetails.bind(this);
    this.registerLightBoxRef = this.registerLightBoxRef.bind(this);
    this.navigateToProductDetails = this.navigateToProductDetails.bind(this);
    this.onPressIn = this.onPressIn.bind(this);
    this.onPressIn = this.onPressIn.bind(this);
    this.onPressOut = this.onPressOut.bind(this);
  }

  componentWillReceiveProps(nextProps) {
    if (this.props.isProductDetailsView !== nextProps.isProductDetailsView) {
      setTimeout(() => {
        this.setState({ isLightBoxCard: !this.state.isLightBoxCard });
      }, !this.state.isLightBoxCard && CLOSE_ANIMATION_DURATION);
    }
  }

  onPressIn() {
    if (this.props.isProductDetailsView) return;
    Animated.spring(this.scale, {
      toValue: 0.9,
      duration: 100,
      useNativeDriver: true,
    }).start();

    this.lighbox.measureLayout(false, lightBoxProps => {
      this.lightBoxProps = lightBoxProps;
    });
  }

  onPressOut() {
    if (this.props.isProductDetailsView) return;
    Animated.spring(this.scale, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }).start();
  }

  async showProductDetails() {
    if (this.props.isSellerSearch) {
      Navigation.push(this.props.componentId, {
        component: {
          name: Routes.SellItemSizes,
          passProps: {
            product: this.props.product,
            accessedFromProfile: false,
            newListing: { isNew: true },
          },
          options: {
            bottomTabs: { visible: false },
          },
        },
      });
    }
    if (this.props.isProductDetailsView) return;
    this.navigateToProductDetails(this.lightBoxProps);
  }

  navigateToProductDetails(lightBoxProps) {
    if (this.props.isDisabled || !lightBoxProps.x) return;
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

    const isDown = false;
    this.props.dispatch(
      animateProductFeed(TAB_BAR_BOTTOM_MAX, NAV_BAR_TOP_MAX, isDown),
    );

    Navigation.showOverlay({
      component: {
        name: Routes.BlurredProductDetailsLightBox,
        passProps: {
          ...lightBoxProps,
          isUniqueLightBox: true,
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

  registerLightBoxRef(ref) {
    this.lighbox = ref;
  }

  render() {
    const { bottom, product } = this.props;
    return (
      <BlurredProductLightBoxView
        isProductDetailsView={this.props.isProductDetailsView}
        imageHeight={this.props.imageHeight}
        imageWidth={this.props.imageWidth}
        bottom={bottom}
        product={product}
        opacity={this.opacity}
        photo={this.props.photo}
        ref={this.registerLightBoxRef}
        onPressIn={this.props.isSellerSearch ? () => {} : this.onPressIn}
        onPressOut={this.props.isSellerSearch ? () => {} : this.onPressOut}
        showProductDetails={this.showProductDetails}
        scale={this.scale}
        style={this.props.style}
        isDisabled={this.props.isDisabled}
        backgroundColor={this.props.backgroundColor}
        isUniqueLightBox={this.props.isUniqueLightBox}
        isLightBoxCard={this.state.isLightBoxCard}
        opened={this.props.opened}
        index={this.props.index}
      />
    );
  }
}

BlurredProductLightBox.propTypes = {
  photo: PropTypes.string.isRequired,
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
  dispatch: PropTypes.func.isRequired,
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
  componentId: PropTypes.string,
  isDisabled: PropTypes.bool,
  isUniqueLightBox: PropTypes.bool,
  isSellerSearch: PropTypes.bool.isRequired,
  opened: PropTypes.bool,
  index: PropTypes.number,
};

BlurredProductLightBox.defaultProps = {
  bottom: 0,
  componentId: '',
  imageHeight: Scaled.screen.width * 0.35,
  imageWidth: Scaled.screen.width * 0.3,
  isProductDetailsView: false,
  backgroundColor: Colors.white,
  style: {},
  isDisabled: false,
  isUniqueLightBox: false,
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
)(BlurredProductLightBox);
