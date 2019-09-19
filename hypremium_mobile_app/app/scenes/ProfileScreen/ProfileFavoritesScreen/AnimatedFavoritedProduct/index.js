import React, { PureComponent } from 'react';
import { View, TouchableOpacity, Text, Animated } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import PinAndShareButton from '../../../../navigation/PinAndShareButton';
import styles from './styles';
import ProductLightBox from '../../../../components/Base/LightBoxes/LightBoxCards/ProductLightBox';
import { Scaled } from '../../../../themes';
import { removeUserFavorite } from '../../../../redux/Inventory/FavoriteProducts/actions';
import { safeImage } from '../../../../lib/utils/ImageUtils';

class FavoritedProduct extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      detailedContainerStyle: styles.detailedContainer,
      gridContainerStyle: styles.gridContainer,
      isFavorited: true,
      height: Scaled.screen.height * 0.179,
      width: new Animated.Value(Scaled.screen.width * 0.8),
      opacity: new Animated.Value(1),
      isVisible: true,
    };
    this.hideProduct = this.hideProduct.bind(this);
    this.presentProductDetails = this.presentProductDetails.bind(this);
    this.shareAnimationHit = this.shareAnimationHit.bind(this);
    this.registerLightBoxRef = this.registerLightBoxRef.bind(this);
  }

  hideProduct() {
    Animated.timing(this.state.opacity, {
      toValue: 0,
      useNativeDriver: true,
    }).start(() =>
      this.props.dispatch(removeUserFavorite(this.props.product.id)),
    );
  }

  priceRange() {
    const { lowest_listing: lowestListing } = this.props.product;
    if (lowestListing > 0) {
      return `$${lowestListing}`;
    }
    return 'SOLD OUT';
  }

  presentProductDetails() {
    if (!this.state.isFavorited) return;
    this.lightBoxCard.getWrappedInstance().showProductDetails();
  }

  shareAnimationHit() {
    this.setState({ isFavorited: !this.state.isFavorited });
  }

  registerLightBoxRef(ref) {
    this.lightBoxCard = ref;
  }
  render() {
    return (
      <Animated.View
        style={{
          opacity: this.state.opacity,
        }}
      >
        <TouchableOpacity
          style={[
            { padding: Scaled.screen.height * 0.012 },
            this.props.isGridView
              ? this.state.gridContainerStyle
              : this.state.detailedContainerStyle,
            this.state.isVisible
              ? {}
              : {
                  shadowOffset: {
                    width: 0,
                    height: 0,
                  },
                  shadowRadius: 0,
                  shadowOpacity: 0,
                },
          ]}
          onPress={this.presentProductDetails}
        >
          <Animated.View
            style={{
              height: this.state.height,
              width: this.state.width,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <View
              style={[
                styles.imageContainer,
                {
                  width: this.props.isGridView ? '100%' : '45%',
                  flexShrink: 20,
                },
              ]}
            >
              <ProductLightBox
                ref={this.registerLightBoxRef}
                imageHeight={Scaled.screen.width * 0.3}
                isFavoritesPage
                product={this.props.product}
                componentId={this.props.componentId}
                photo={safeImage(this.props.product.photos_thumb)}
                isDisabled={!this.state.isFavorited}
              />
            </View>
            {!this.props.isGridView && (
              <View style={styles.rightSide}>
                <View style={styles.productDetails}>
                  <Text
                    style={styles.titleText}
                    numberOfLines={3}
                    ellipsizeMode="tail"
                  >
                    {this.props.product.name}
                  </Text>
                  <Text style={styles.itemPrice}>{this.priceRange()}</Text>
                </View>
                <View style={styles.pinAndShareContainer}>
                  <PinAndShareButton
                    productID={this.props.product.id}
                    productName={this.props.product.name}
                    shareIsHidden
                    animationComplete={this.hideProduct}
                    animationHit={this.shareAnimationHit}
                  />
                </View>
              </View>
            )}
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>
    );
  }
}

FavoritedProduct.propTypes = {
  dispatch: PropTypes.func.isRequired,
  isGridView: PropTypes.bool.isRequired,
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    photos: PropTypes.arrayOf(PropTypes.string.isRequired),
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired),
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default connect(
  null,
  null,
)(FavoritedProduct);
