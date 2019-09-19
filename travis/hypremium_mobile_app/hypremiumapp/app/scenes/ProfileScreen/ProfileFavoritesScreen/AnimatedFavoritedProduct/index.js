import React, { PureComponent } from 'react';
import { View, TouchableOpacity, Text, Animated } from 'react-native';
import PropTypes from 'prop-types';
import PinAndShareButton from '../../../../navigation/PinAndShareButton';
import styles from './styles';
import ProductLightBox from '../../../../components/Base/LightBoxes/LightBoxCards/ProductLightBox';
import Fade from '../../../../components/Base/Fade';
import { Scaled } from '../../../../themes';

class FavoritedProduct extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      detailedContainerStyle: styles.detailedContainer,
      gridContainerStyle: styles.gridContainer,
      isFavorited: true,
      height: new Animated.Value(Scaled.screen.height * 0.179),
      width: new Animated.Value(Scaled.screen.width * 0.8),
      containerHeight: new Animated.Value(Scaled.screen.height * 0.2),
      containerWidth: new Animated.Value(Scaled.screen.width),
      opacity: new Animated.Value(1),
      isVisible: true,
    };
    this.hideProduct = this.hideProduct.bind(this);
    this.presentProductDetails = this.presentProductDetails.bind(this);
    this.shareAnimationHit = this.shareAnimationHit.bind(this);
    this.registerLightBoxRef = this.registerLightBoxRef.bind(this);
  }

  hideProduct() {
    this.setState({ isVisible: false });
    Animated.parallel([
      Animated.timing(this.state.height, {
        toValue: 0,
      }),
      Animated.timing(this.state.width, {
        toValue: 0,
      }),
      Animated.timing(this.state.containerHeight, {
        toValue: 0,
      }),
      Animated.timing(this.state.containerWidth, {
        toValue: 0,
      }),
    ]).start(() => {
      Animated.timing(this.state.opacity, {
        toValue: 1,
      }).start();
    });
  }

  priceRange() {
    const { listings } = this.props.product;
    if (listings.length > 0) {
      const prices = listings.map(item => item.asking_price);
      const max = Math.max(...prices);
      const min = Math.min(...prices);
      if (min === max) {
        return `$${min}`;
      }
      return `$${min} - $${max}`;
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
          height: !this.props.isGridView
            ? this.state.containerHeight
            : Scaled.screen.height / 3.5,
          width: !this.props.isGridView
            ? this.state.containerWidth
            : Scaled.screen.width / 2,
          marginBottom: 10,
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
                height="80%"
                isFavoritesPage
                product={this.props.product}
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
                  <Fade visible={this.state.isVisible} speed={100}>
                    <PinAndShareButton
                      productID={this.props.product.id}
                      productName={this.props.product.name}
                      style={styles.pinAndShareButton}
                      shareIsHidden
                      animationComplete={this.hideProduct}
                      animationHit={this.shareAnimationHit}
                    />
                  </Fade>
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
  isGridView: PropTypes.bool.isRequired,
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    photos: PropTypes.arrayOf(PropTypes.string.isRequired),
    listings: PropTypes.arrayOf(
      PropTypes.shape({ asking_price: PropTypes.number }).isRequired,
    ).isRequired,
  }).isRequired,
};

export default FavoritedProduct;
