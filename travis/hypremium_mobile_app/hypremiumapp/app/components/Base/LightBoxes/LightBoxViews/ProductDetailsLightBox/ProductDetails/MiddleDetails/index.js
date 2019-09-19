import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import { oneButtonAlert } from '../../../../../../../lib/utils/AlertUtils';
import {
  isTops,
  isShoes,
  isBottoms,
  isOuterwear,
} from '../../../../../../../lib/utils/ProductUtils';
import styles from './styles';
import SizesAndPriceModal from '../../../../../Modals/SizesAndPriceModal/index';
import ProductDetailsBigButton from '../../ProductDetailsBigButton/index';
import ScrollToSee from '../../../../../../Lottie/ScrollToSee/index';
import {
  refreshTokensIfNecessary,
  updateSellerProfile,
} from '../../../../../../../redux/User/SellerProfiles/actions';
import { refreshSellerInfo } from '../../../../../../../lib/AmplifyUtils';

class MiddleDetails extends Component {
  constructor(props) {
    super(props);
    this.state = {
      lowestPrice: 0,
      selectedItem: null,
      fromBuyButton: false,
      isSizeModalVisible: false,
      makeOfferPressed: false,
    };

    this.selectListing = this.selectListing.bind(this);
    this.navigateToListingFlow = this.navigateToListingFlow.bind(this);
    this.toggleModal = this.toggleModal.bind(this);
    this.handleBuy = this.handleBuy.bind(this);
    this.createOffer = this.createOffer.bind(this);
    this.resetBuyButtonState = this.resetBuyButtonState.bind(this);
    this.handleTokenRefresh = this.handleTokenRefresh.bind(this);
  }

  componentDidMount() {
    this.props.dispatch(refreshTokensIfNecessary(this.handleTokenRefresh));
  }

  async componentDidUpdate(prevProps) {
    if (!prevProps.resetSelectedOffer && this.props.resetSelectedOffer) {
      this.resetBuyButtonState();
    }
    if (
      (prevProps.sellerStatus === 'pending' || !prevProps.sellerStatus) &&
      this.props.sellerStatus === 'approved'
    ) {
      await this.props.dispatch(
        refreshTokensIfNecessary(this.handleTokenRefresh),
      );
    }
  }

  async handleTokenRefresh() {
    const { id } = this.props;
    await Promise.all([
      this.props.dispatch(updateSellerProfile(id, true)),
      this.props.dispatch(refreshSellerInfo()),
    ]);
  }

  resetBuyButtonState() {
    this.setState({
      selectedItem: null,
      makeOfferPressed: false,
      fromBuyButton: false,
    });
  }

  showLowestPrice() {
    const { listings } = this.props;
    if (listings.length === 1) {
      this.setState({ lowestPrice: listings[0].asking_price });
    } else if (listings.length > 0) {
      const lowestPrice = listings.reduce(
        (prev, curr) =>
          prev.asking_price < curr.asking_price
            ? prev.asking_price
            : curr.asking_price,
      );
      this.setState({ lowestPrice });
    }
  }

  generateSizesAndPrices() {
    if (this.props.loading) return;
    const sizeOptions = [];
    const {
      subcategory: { category },
    } = this.props.product;
    const { listings } = this.props;

    if (isTops(category.name)) {
      sizeOptions.push(...this.props.clothingSizes);
    } else if (isBottoms(category.name)) {
      sizeOptions.push(...this.props.pantSizes);
    } else if (isShoes(category.name)) {
      sizeOptions.push(...this.props.shoeSizes);
    } else if (isOuterwear(category.name)) {
      sizeOptions.push(...this.props.clothingSizes);
    } else {
      sizeOptions.push({ size: 'One Size' });
    }

    // returns sizes and prices
    return sizeOptions.map(size => ({
      size: size.size,
      listings: listings
        .filter(
          listing => listing.size.toUpperCase() === size.size.toUpperCase(),
        )
        .sort(),
    }));
  }

  selectListing(selectedItem) {
    this.setState({ selectedItem });
    this.props.fetchHighestOffer(selectedItem);
    if (this.state.fromBuyButton) {
      this.props.listingSelected(selectedItem);
    }
  }

  async navigateToListingFlow() {
    const { product } = this.props;
    const newListing = {
      isNew: true,
    };
    if (this.props.sellerStatus === 'approved') {
      const item = { product, newListing, accessedFromProduct: true };
      return this.props.navigateToSellItem(item);
    }

    return oneButtonAlert(
      'Unable to sell.',
      'You must first complete the seller application process.',
      { text: 'OK' },
    );
  }

  toggleModal(toggleFromBuyButton) {
    this.setState({ isSizeModalVisible: !this.state.isSizeModalVisible });
    if (toggleFromBuyButton) {
      this.setState({
        fromBuyButton: !this.state.fromBuyButton,
        makeOfferPressed: !this.state.makeOfferPressed,
      });
    }
  }

  handleBuy() {
    return this.state.selectedItem
      ? this.props.toggleCheckout(this.state.selectedItem)
      : this.toggleModal(true);
  }

  priceText() {
    const { selectedItem, lowestPrice } = this.state;
    if (selectedItem) {
      const { asking_price: askingPrice } = selectedItem;
      return askingPrice !== 'SOLD OUT' ? `$${askingPrice}` : askingPrice;
    }
    return lowestPrice ? `From $${lowestPrice}` : 'SOLD OUT';
  }

  createOffer(selectedSize) {
    const selectedItem = this.props.product;
    selectedItem.size = selectedSize;
    selectedItem.asking_price = 'SOLD OUT';
    this.setState({ selectedItem });
    this.props.createOffer(selectedItem);
    this.props.fetchHighestOffer(selectedItem);
  }

  renderBuyText() {
    return this.state.lowestPrice === 0 ? 'MAKE OFFER' : 'BUY';
  }

  renderScrollToSee() {
    if (!this.props.hasSeenProductsPage) {
      return <ScrollToSee />;
    }
    return <View />;
  }

  render() {
    return (
      <View style={styles.wrapper}>
        <Animatable.View
          useNativeDriver
          duration={500}
          ref={ref => {
            this.detailsView = ref;
          }}
          style={styles.animatedContainer}
        >
          {!this.props.showPriceConfirmation && (
            <View style={styles.container}>
              <LinearGradient
                colors={[
                  'rgba(33, 33, 33, 0)',
                  'rgba(33, 33, 33, 0)',
                  'rgba(33, 33, 33, 0)',
                ]}
                style={[styles.detailContainer]}
              >
                <View style={styles.productNameContainer}>
                  {this.renderScrollToSee()}
                  <Text
                    numberOfLines={3}
                    adjustsFontSizeToFit
                    minimumFontScale={0.4}
                    style={styles.productName}
                  >
                    {this.props.product.name}
                  </Text>
                </View>
                <View style={styles.bottomDetailsContainer}>
                  <View style={styles.bottomDetails}>
                    <SizesAndPriceModal
                      lowestPrice={this.state.lowestPrice}
                      isVisible={this.state.isSizeModalVisible}
                      toggleModal={this.toggleModal}
                      onPress={this.selectListing}
                      data={this.generateSizesAndPrices()}
                      isUserAuthenticated={this.props.isUserAuthenticated}
                      selectedSize={this.state.selectedItem}
                      productId={this.props.product.id}
                      createOffer={this.createOffer}
                      fromBuyButton={this.state.fromBuyButton}
                      makeOfferPressed={this.state.makeOfferPressed}
                      loading={this.props.loading}
                    />
                    <View style={styles.priceContainer} resizeMode="contain">
                      <Text
                        style={[
                          styles.priceText,
                          !this.state.lowestPrice && styles.soldOutText,
                        ]}
                      >
                        {this.priceText()}
                      </Text>
                    </View>
                  </View>
                </View>
              </LinearGradient>
              <View style={styles.footer}>
                <ProductDetailsBigButton
                  title="SELL"
                  onPress={this.navigateToListingFlow}
                />
                <ProductDetailsBigButton
                  title={this.renderBuyText()}
                  onPress={this.handleBuy}
                />
              </View>
            </View>
          )}
        </Animatable.View>
      </View>
    );
  }
}

MiddleDetails.propTypes = {
  dispatch: PropTypes.func.isRequired,
  id: PropTypes.number.isRequired,
  isUserAuthenticated: PropTypes.bool.isRequired,
  showPriceConfirmation: PropTypes.bool,
  toggleCheckout: PropTypes.func.isRequired,
  listingSelected: PropTypes.func.isRequired,
  sellerStatus: PropTypes.string.isRequired,
  product: PropTypes.shape({
    subcategory: PropTypes.shape({
      category_id: PropTypes.number.isRequired,
      id: PropTypes.number.isRequired,
    }).isRequired,
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    brand_id: PropTypes.number.isRequired,
  }).isRequired,
  listings: PropTypes.arrayOf(PropTypes.shape({}).isRequired).isRequired,
  pantSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string.isRequired,
      id: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  shoeSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string.isRequired,
      id: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  clothingSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string.isRequired,
      id: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  navigateToSellItem: PropTypes.func.isRequired,
  createOffer: PropTypes.func.isRequired,
  hasSeenProductsPage: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  fetchHighestOffer: PropTypes.func.isRequired,
  resetSelectedOffer: PropTypes.bool.isRequired,
};

const mapStateToProps = state => ({
  clothingSizes: state.static.snippets.sizes.clothingSizes,
  pantSizes: state.static.snippets.sizes.pantSizes,
  shoeSizes: state.static.snippets.sizes.shoeSizes,
  isUserAuthenticated: state.core.authenticated,
  sellerStatus: state.user.sellerProfile.state,
  id: state.user.sellerProfile.id,
});

MiddleDetails.defaultProps = {
  showPriceConfirmation: false,
};

export default connect(
  mapStateToProps,
  null,
  null,
  { withRef: true },
)(MiddleDetails);
