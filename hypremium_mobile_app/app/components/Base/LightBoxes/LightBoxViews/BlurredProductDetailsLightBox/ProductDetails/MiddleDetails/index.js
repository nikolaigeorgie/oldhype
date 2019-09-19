import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text, LayoutAnimation } from 'react-native';
import { connect } from 'react-redux';
import { oneButtonAlert } from '../../../../../../../lib/utils/AlertUtils';
import SizesAndPriceModal from '../../../../../Modals/SizesAndPriceModal/index';
import ProductDetailsBigButton from '../../ProductDetailsBigButton/index';
import ScrollToSee from '../../../../../../Lottie/ScrollToSee/index';
import InfoButton from '../../../../../Buttons/InfoButton';
import styles from './styles';
import { lightSpringAnimation } from '../../../../../../../lib/utils/AnimationUtils';
import { triggerHapticFeedback } from '../../../../../../../lib/utils/DeviceUtils';
import ProductDetail from '../../../../../../../components/ProductDetail';
import ProductBottomDetails from '../../../../../../ProductBottomDetails';

class MiddleDetails extends Component {
  constructor(props) {
    super(props);

    this.state = {
      selectedItem: null,
      isInfoExpanded: false,
    };

    this.selectListing = this.selectListing.bind(this);
    this.navigateToListingFlow = this.navigateToListingFlow.bind(this);
    this.handleBuy = this.handleBuy.bind(this);
    this.createOffer = this.createOffer.bind(this);
    this.resetBuyButtonState = this.resetBuyButtonState.bind(this);
    this.toggleMoreInfo = this.toggleMoreInfo.bind(this);
  }

  componentWillUpdate() {
    return LayoutAnimation.configureNext(lightSpringAnimation);
  }

  componentDidUpdate(prevProps) {
    if (!prevProps.resetSelectedOffer && this.props.resetSelectedOffer) {
      this.resetBuyButtonState();
    }
  }

  resetBuyButtonState() {
    this.setState({
      selectedItem: null,
    });
  }

  generateSizesAndPrices() {
    if (this.props.loading) return [];
    let sizearr = this.props.sizes[this.props.product.subcategory.name];
    if (sizearr === undefined) {
      sizearr = [{ size: 'One Size' }];
    }

    const listings = this.props.listings || [];

    const formattedSizesPrices = sizearr.map(size => ({
      size: size.size,
      listings: listings
        .filter(
          listing => listing.size.toUpperCase() === size.size.toUpperCase(),
        )
        .sort((a, b) => a.asking_price > b.asking_price),
    }));

    const sizesWithListings = formattedSizesPrices.filter(
      item => item.listings.length > 0,
    );
    const sizesWithoutListings = formattedSizesPrices.filter(
      item => item.listings.length === 0,
    );

    return [...sizesWithListings, ...sizesWithoutListings];
  }

  selectListing(selectedItem) {
    this.setState({ selectedItem });
    this.props.fetchHighestOffer(selectedItem);
    this.props.listingSelected(selectedItem);
  }

  navigateToListingFlow() {
    triggerHapticFeedback();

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

  toggleMoreInfo() {
    triggerHapticFeedback();
    this.setState({ isInfoExpanded: !this.state.isInfoExpanded });
  }

  handleBuy() {
    triggerHapticFeedback();
    if (this.props.isUserAuthenticated) {
      return this.state.selectedItem
        ? this.props.toggleCheckout(this.state.selectedItem)
        : this.props.toggleSizeSelectionModal(true);
    }
    return this.props.navigateToSignup();
  }

  priceText() {
    const { selectedItem } = this.state;
    const { lowestPrice } = this.props;
    if (selectedItem) {
      const { asking_price: askingPrice } = selectedItem;
      return askingPrice !== 'SOLD OUT' ? `$${askingPrice}` : askingPrice;
    }
    return lowestPrice ? `${lowestPrice}` : 'SOLD OUT';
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
    return this.props.lowestPrice === 0 ? 'Offer' : 'Buy Now';
  }

  renderScrollToSee() {
    if (!this.props.hasSeenProductsPage && !this.state.isInfoExpanded) {
      return <ScrollToSee />;
    }
    return <View />;
  }

  renderSizeSelectionModal() {
    return (
      <SizesAndPriceModal
        isVisible={this.props.isSizeModalVisible}
        toggleModal={this.props.toggleSizeSelectionModal}
        onPress={this.selectListing}
        data={this.generateSizesAndPrices()}
        isUserAuthenticated={this.props.isUserAuthenticated}
        selectedSize={this.state.selectedItem}
        productId={this.props.product.id}
        createOffer={this.createOffer}
        product={this.props.product}
      />
    );
  }

  render() {
    return (
      <View style={styles.wrapper}>
        {!this.props.showPriceConfirmation && (
          <View useNativeDriver style={styles.animatedContainer}>
            <View style={styles.container}>
              <View
                style={[
                  styles.productNameContainer,
                  this.state.isInfoExpanded && styles.shadowContainer,
                ]}
              >
                {this.renderScrollToSee()}
                <ProductDetail
                  productName={this.props.product.name}
                  categoryName={this.props.product.subcategory.name}
                />
                <Text
                  style={[
                    styles.lowestPrice,
                    this.props.lowestPrice === 'SOLD OUT' && styles.soldOutText,
                  ]}
                  adjustsFontSizeToFit
                  minimumFontScale={0.1}
                >
                  {!this.props.loading && this.priceText()}
                </Text>
              </View>

              <ProductBottomDetails
                release_date={this.props.product.release_date}
                retail_price={this.props.product.retail_price}
                isInfoExpanded={this.state.isInfoExpanded}
                description={this.props.product.description}
                color={this.props.product.color}
                sku={this.props.product.sku}
              />
              <View style={styles.footer}>
                <View style={styles.infoContainer}>
                  <InfoButton onPress={this.toggleMoreInfo} />
                  <Text style={[styles.brandName]}>
                    {this.props.product.brand.name}
                  </Text>
                </View>
                <View style={styles.actionButtonsContainer}>
                  <ProductDetailsBigButton
                    title="Sell"
                    onPress={this.navigateToListingFlow}
                  />
                  <ProductDetailsBigButton
                    title={this.renderBuyText()}
                    onPress={this.handleBuy}
                    loading={this.props.loading}
                    disabled={this.props.loading}
                    isDark
                  />
                </View>
              </View>
            </View>
            {this.renderSizeSelectionModal()}
          </View>
        )}
      </View>
    );
  }
}

MiddleDetails.propTypes = {
  isUserAuthenticated: PropTypes.bool.isRequired,
  showPriceConfirmation: PropTypes.bool,
  toggleCheckout: PropTypes.func.isRequired,
  listingSelected: PropTypes.func.isRequired,
  sellerStatus: PropTypes.string.isRequired,
  product: PropTypes.shape({
    sku: PropTypes.string,
    retail_price: PropTypes.string,
    release_date: PropTypes.string,
    brand: PropTypes.shape({
      name: PropTypes.string,
    }),
    description: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,

    subcategory: PropTypes.shape({
      category_id: PropTypes.number.isRequired,
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
    }).isRequired,
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    brand_id: PropTypes.number.isRequired,
  }).isRequired,
  listings: PropTypes.arrayOf(PropTypes.shape({}).isRequired).isRequired,
  navigateToSellItem: PropTypes.func.isRequired,
  createOffer: PropTypes.func.isRequired,
  hasSeenProductsPage: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  fetchHighestOffer: PropTypes.func.isRequired,
  resetSelectedOffer: PropTypes.bool.isRequired,
  navigateToSignup: PropTypes.func.isRequired,
  isSizeModalVisible: PropTypes.bool.isRequired,
  toggleSizeSelectionModal: PropTypes.func.isRequired,
  lowestPrice: PropTypes.string.isRequired,
  sizes: PropTypes.arrayOf(PropTypes.object).isRequired,
};

const mapStateToProps = state => ({
  sizes: state.static.snippets.sizes,
  isUserAuthenticated: state.core.authenticated,
  sellerStatus: state.user.sellerProfile.state,
});

MiddleDetails.defaultProps = {
  showPriceConfirmation: false,
};

export default connect(
  mapStateToProps,
  null,
)(MiddleDetails);
