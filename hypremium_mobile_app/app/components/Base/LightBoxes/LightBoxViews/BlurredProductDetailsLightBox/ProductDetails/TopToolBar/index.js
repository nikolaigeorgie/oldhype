import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Image, TouchableOpacity } from 'react-native';
import { Images } from '../../../../../../../themes/index';
import CustomNavBar from '../../../../../NavBars/CustomNavBar/index';
import OrderConfirmedHeader from './OrderConfirmedHeader/index';
import ProductViewHeader from './ProductViewHeader/index';
import PinAndShareButton from '../../../../../../../navigation/PinAndShareButton/index';
import styles from './styles';

class TopToolBar extends Component {
  renderBrandLogo() {
    const { brandLogo } = this.props;

    return (
      <TouchableOpacity
        style={styles.brandImageContainer}
        onPress={this.props.onBrandPress}
      >
        <Image
          style={styles.brandLogoImage}
          source={{ uri: brandLogo }}
          resizeMode="contain"
        />
      </TouchableOpacity>
    );
  }

  renderProductDetailsHeader() {
    const { id, name, showPriceConfirmation } = this.props;
    if (!this.props.showCheckout && !showPriceConfirmation) {
      return (
        <ProductViewHeader
          registerRef={ref => {
            this.productHeader = ref;
          }}
          isProductView
          animatableOpacity={this.props.animatableOpacity}
          onPress={this.props.closeLightBox}
          centerImage={this.renderBrandLogo()}
        >
          <PinAndShareButton productID={id} productName={name} />
        </ProductViewHeader>
      );
    }
    return <View />;
  }

  renderPriceConfirmation() {
    const { showPriceConfirmation, id, name, showCheckout } = this.props;
    if (showPriceConfirmation && !showCheckout) {
      return (
        <View style={styles.priceConfirmation} duration={500} useNativeDriver>
          <CustomNavBar
            leftButton={
              <Image source={Images.xIcon} style={styles.closeButtonImage} />
            }
            rightButton={
              <PinAndShareButton
                favoriteIsHidden
                productID={id}
                productName={name}
              />
            }
            onPressLeft={this.props.hidePriceConfirmation}
          />
        </View>
      );
    }
    return <View />;
  }

  renderCheckoutAndConfirmationHeader() {
    const { order_id: orderId, offerSelected } = this.props;
    if (this.props.showCheckout) {
      return (
        <View style={styles.checkoutContainer}>
          {!this.props.isOrderConfirmed && (
            <CustomNavBar
              title=""
              leftButton={
                <Image
                  source={Images.backArrowIcon}
                  style={styles.backArrowIcon}
                />
              }
              onPressLeft={this.props.hideCheckout}
            />
          )}
          {this.props.isOrderConfirmed && (
            <OrderConfirmedHeader
              dismissOrderDetails={this.props.dismissOrderDetails}
              order_id={orderId}
              offerSelected={offerSelected}
              title={offerSelected ? 'Offer' : 'Order'}
            />
          )}
        </View>
      );
    }
    return <View />;
  }

  render() {
    return (
      <View style={styles.container}>
        {this.renderProductDetailsHeader()}
        {this.renderPriceConfirmation()}
        {this.renderCheckoutAndConfirmationHeader()}
      </View>
    );
  }
}

TopToolBar.propTypes = {
  showCheckout: PropTypes.bool,
  isOrderConfirmed: PropTypes.bool,
  closeLightBox: PropTypes.func.isRequired,
  animatableOpacity: PropTypes.shape({
    value: PropTypes.string,
  }).isRequired,
  hideCheckout: PropTypes.func.isRequired,
  hidePriceConfirmation: PropTypes.func.isRequired,
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  dismissOrderDetails: PropTypes.func.isRequired,
  order_id: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired,
  offerSelected: PropTypes.bool.isRequired,
  showPriceConfirmation: PropTypes.bool.isRequired,
  brandLogo: PropTypes.string.isRequired,
  onBrandPress: PropTypes.func,
};

TopToolBar.defaultProps = {
  showCheckout: false,
  isOrderConfirmed: false,
  onBrandPress: () => {},
};
export default TopToolBar;
