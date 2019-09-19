import React, { Component } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import Image from '../../../components/FastImage';
import styles from './styles';
import { Images } from '../../../themes';
import StandardCarousel from '../../../components/Base/Lists/StandardCarousel';
import SettingsCustomNavBar from '../../../components/Base/NavBars/SettingsCustomNavBar';
import SimpleLoaderSmall from '../../../components/Lottie/SimpleLoaderSmall';
import WhiteButton from '../../../components/Base/Buttons/WhiteButton';
import { trackScreenView } from '../../../lib/GoogleAnalytics';

const createMappingForSizePicker = arrayOfSizes => {
  const mappedSizes = [];
  arrayOfSizes.forEach(clothingSize => {
    mappedSizes.push({ size: clothingSize.size });
  });

  return mappedSizes;
};

class NewListingSizeScreen extends Component {
  constructor(props) {
    super(props);
    let sizeOptions;
    const category = props.product.subcategory.category.name;
    const clothingSizes = createMappingForSizePicker(props.clothingSizes);
    const pantSizes = createMappingForSizePicker(props.pantSizes);
    const shoeSizes = createMappingForSizePicker(props.shoeSizes);
    const accessorySizes = [{ size: 'One Size' }];

    if (category === 'Bottoms') {
      sizeOptions = pantSizes;
    } else if (category === 'Shoes') {
      sizeOptions = shoeSizes;
    } else if (category === 'Accessories') {
      sizeOptions = accessorySizes;
    } else {
      sizeOptions = clothingSizes;
    }

    const selectedSize =
      sizeOptions.length === 1
        ? sizeOptions[0].size
        : sizeOptions[Math.round(sizeOptions.length / 2)].size;

    this.state = {
      selectedSize,
      sizeOptions,
      sizeIsValid: true,
    };

    this.getSelectedSize = this.getSelectedSize.bind(this);
    this.navigateToPrice = this.navigateToPrice.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewListingSelectSizeScreen');
  }

  getSelectedSize(size) {
    this.setState({ selectedSize: size, sizeIsValid: true });
  }

  navigateToPrice() {
    const product = { ...this.props.product };
    const newListing = { ...this.props.newListing };
    newListing.size = this.state.selectedSize;
    if (!this.props.newListing.id) {
      newListing.userPhotos = [
        { title: 'Front', base64: 'Front', url: 'Front' },
        { title: 'Back', base64: 'Back', url: 'Back' },
        { title: 'Side', base64: 'Side', url: 'Side' },
      ];
    }

    // TODO: once we have used items, update this boolean
    const deadstockListing = true;

    if (deadstockListing) {
      newListing.isNew = true;
      newListing.defectsArray = ['No Defects'];
      NavigationActions.newListingPackaging({
        newListing,
        product,
        accessedFromProfile: this.props.accessedFromProfile,
        accessedFromProduct: this.props.accessedFromProduct,
      });
    } else {
      newListing.isNew = false;
      NavigationActions.newListingDefects({
        newListing,
        product,
        accessedFromProfile: this.props.accessedFromProfile,
        accessedFromProduct: this.props.accessedFromProduct,
      });
    }
  }

  render() {
    const { photos_thumb, name } = this.props.product;
    const { size } = this.props.newListing;
    return (
      <View style={styles.container}>
        <SettingsCustomNavBar
          title=""
          leftImage={Images.backArrowIcon}
          onPressLeft={NavigationActions.pop}
          isWhite={false}
        />
        <View style={styles.bodyContainer}>
          <View style={styles.itemDetailContainer}>
            <View style={styles.imageContainer}>
              <Image
                resizeMode="contain"
                source={{ uri: photos_thumb[0] }}
                style={[styles.itemImage]}
                renderIndicator={() => <SimpleLoaderSmall />}
              />
            </View>
            <Text style={styles.itemName}>{name}</Text>
          </View>
          <View style={styles.sizePickerContainer}>
            <StandardCarousel
              data={this.state.sizeOptions}
              headerText="Size"
              onChangeData={this.getSelectedSize}
              initialValue={size}
            />
          </View>
          <View style={styles.buttonContainer}>
            <WhiteButton
              text="NEXT"
              onPress={this.navigateToPrice}
              disabled={!this.state.sizeIsValid}
            />
          </View>
        </View>
      </View>
    );
  }
}

NewListingSizeScreen.propTypes = {
  clothingSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string.isRequired,
      id: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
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
  product: PropTypes.shape({
    category: PropTypes.string,
    name: PropTypes.string,
    id: PropTypes.number,
    photos_thumb: PropTypes.arrayOf(PropTypes.string),
    products: PropTypes.array,
    sku: PropTypes.string,
    subcategory: PropTypes.shape({
      category: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
  }).isRequired,
  newListing: PropTypes.shape({
    size: PropTypes.string,
    price: PropTypes.string,
    isNew: PropTypes.bool.isRequired,
    id: PropTypes.number,
    defectsArray: PropTypes.oneOfType([
      PropTypes.arrayOf(PropTypes.string),
      PropTypes.arrayOf(PropTypes.bool),
    ]),
    tags: PropTypes.bool,
    packaging: PropTypes.oneOfType([
      PropTypes.arrayOf(PropTypes.string),
      PropTypes.string,
    ]),
    userPhotos: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string,
        base64: PropTypes.string,
        url: PropTypes.string,
      }),
    ),
  }),
  accessedFromProfile: PropTypes.bool,
  accessedFromProduct: PropTypes.bool,
};

NewListingSizeScreen.defaultProps = {
  accessedFromProfile: false,
  accessedFromProduct: false,
  newListing: {},
};

const mapStateToProps = state => ({
  shoeSizes: state.static.snippets.sizes.shoeSizes,
  clothingSizes: state.static.snippets.sizes.clothingSizes,
  pantSizes: state.static.snippets.sizes.pantSizes,
});

export default connect(mapStateToProps)(NewListingSizeScreen);
