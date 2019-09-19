import React, { PureComponent } from 'react';
import {
  TouchableWithoutFeedback,
  View,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import { connect } from 'react-redux';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import styles from './styles';
import WhiteButton from '../../../../components/Base/Buttons/WhiteButton';
import { Colors } from '../../../../themes';
import BottomPanel from '../../../../components/Base/Modals/BottomPanel';
import BasicVerticalList from '../../../../components/Base/Lists/BasicVerticalList';
import { createProduct } from '../../../../redux/Inventory/Products/actions';
import { reportError } from '../../../../redux/Errors/actions';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';
import ProductImageUpload from '../../../../components/Base/Buttons/ProductImageUpload';
import MaterialTextField from '../../../../components/Base/TextInputs/MaterialTextField';
import SettingsNavBar from '../../../../components/Base/NavBars/SettingsNavBar';
import ModalPicker from '../../../../components/Base/Modals/ModalPicker';

class NewListingManualFinalizationScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      category: {
        name: 'Choose Category',
      },
      subcategory: {
        name: 'Choose Subcategory',
      },
      size: { size: 'Choose Size' },
      nextButtonEnabled: false,
      categoryModalVisibility: false,
      subcategoryModalVisibility: false,
      sizeModalVisibility: false,
      subcategoryOptions: [],
      sizeOptions: [],
      loading: false,
    };

    this.showModal = this.showModal.bind(this);
    this.hideModal = this.hideModal.bind(this);

    this.selectCategory = this.selectCategory.bind(this);
    this.closeCategoryModal = this.closeCategoryModal.bind(this);

    this.selectSubcategory = this.selectSubcategory.bind(this);
    this.closeSubCategoryModal = this.closeSubCategoryModal.bind(this);

    this.selectSize = this.selectSize.bind(this);
    this.closeSizeModal = this.closeSizeModal.bind(this);

    this.navigateToPackaging = this.navigateToPackaging.bind(this);
    this.setNextButtonState = this.setNextButtonState.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewListingManualFinalizationScreen');
  }

  onChangeText(key, value) {
    this.setState({ [key]: value }, this.setNextButtonState);
  }

  setNextButtonState() {
    if (
      this.state.category.name !== 'Choose Category' &&
      this.state.subcategory.name !== 'Choose Subcategory' &&
      this.state.size.size !== 'Choose Size'
    ) {
      this.setState({ nextButtonEnabled: true });
    } else {
      this.setState({ nextButtonEnabled: false });
    }
  }

  showModal(modalType) {
    this.setState({ [modalType]: true });
  }

  hideModal(modalType) {
    this.setState({ [modalType]: false });
  }

  selectCategory(name) {
    this.setState({
      category: { name },
    });
  }

  closeCategoryModal() {
    const category = this.props.categories.filter(
      item => item.name === this.state.category.name,
    );
    if (!category[0]) return;
    const { subcategories: subcategoryOptions } = category[0];

    this.setState({
      categoryModalVisibility: false,
      category: category[0],
      subcategoryOptions,
      subcategory: { name: 'Choose Subcategory' },
      size: { size: 'Choose Size' },
    });
    this.setNextButtonState();
  }

  selectSubcategory(name) {
    this.setState({ subcategory: { name } });
  }

  closeSubCategoryModal() {
    const subcategory = this.state.subcategoryOptions.filter(
      item => item.name === this.state.subcategory.name,
    );

    if (!subcategory[0]) return;

    const category = this.state.category.name.toLowerCase();
    let sizeOptions;
    const {
      pantSizes,
      shoeSizes,
      accessorySizes,
      clothingSizes,
    } = this.props.sizes;

    if (category === 'Bottoms') {
      sizeOptions = pantSizes;
    } else if (category === 'Shoes') {
      sizeOptions = shoeSizes;
    } else if (category === 'Accessories') {
      sizeOptions = accessorySizes;
    } else {
      sizeOptions = clothingSizes;
    }

    this.setState(
      {
        subcategoryModalVisibility: false,
        sizeOptions,
        subcategory: subcategory[0],
        size: { size: 'Choose Size' },
      },
      this.setNextButtonState,
    );
  }

  selectSize(size) {
    this.setState({ size: { size } }, this.setNextButtonState);
  }

  closeSizeModal() {
    this.setState({ sizeModalVisibility: false });
  }

  async navigateToPackaging() {
    const { dispatch } = this.props;
    this.setState({ loading: true });
    const productObject = {
      ...this.props.product,
      category_id: this.state.category.id,
      subcategory_id: this.state.subcategory.id,
      brand_id: 6,
    };

    const userPhotos = [
      { title: 'Front', base64: 'Front', url: 'Front' },
      { title: 'Back', base64: 'Back', url: 'Back' },
      { title: 'Side', base64: 'Side', url: 'Side' },
    ];

    try {
      const product = await dispatch(createProduct(productObject));
      product.size = this.state.size;
      product.userPhotos = userPhotos;

      const newListing = {};
      newListing.size = this.state.size.size;
      newListing.userPhotos = [
        { title: 'Front', base64: 'Front', url: 'Front' },
        { title: 'Back', base64: 'Back', url: 'Back' },
        { title: 'Side', base64: 'Side', url: 'Side' },
      ];

      newListing.isNew = true;
      newListing.defectsArray = ['No Defects'];

      NavigationActions.newListingPackaging({ product, newListing });
      this.setState({ loading: false });
    } catch (err) {
      await dispatch(reportError(err.message));
      this.setState({ loading: false });
    }
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <SettingsNavBar headerText="New Product" />
          <ProductImageUpload
            disabled
            photos={this.props.product.photos}
            photoUploadedCompleted={this.updatePhotos}
          />

          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={() => this.showModal('categoryModalVisibility')}
          >
            <MaterialTextField
              editable={false}
              height="100%"
              fontColor={
                this.state.category.name === 'Choose Category'
                  ? Colors.HLighterGray
                  : Colors.black
              }
              value={this.state.category.name}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => this.showModal('subcategoryModalVisibility')}
            style={styles.buttonContainer}
          >
            <MaterialTextField
              editable={false}
              height="100%"
              fontColor={
                this.state.subcategory.name === 'Choose Subcategory'
                  ? Colors.HLighterGray
                  : Colors.black
              }
              value={this.state.subcategory.name}
            />
          </TouchableOpacity>

          <TouchableOpacity
            disabled={this.state.size.size === 'Choose Subcategory'}
            onPress={() => this.showModal('sizeModalVisibility')}
            style={styles.buttonContainer}
          >
            <MaterialTextField
              editable={false}
              height="100%"
              fontColor={
                this.state.size.size === 'Choose Size'
                  ? Colors.HLighterGray
                  : Colors.black
              }
              value={this.state.size.size}
            />
          </TouchableOpacity>

          <View style={styles.nextButtonContainer}>
            <WhiteButton
              text="NEXT"
              onPress={this.navigateToPackaging}
              disabled={!this.state.nextButtonEnabled}
              isLoading={this.state.loading}
            />
          </View>

          <ModalPicker
            showPicker={this.state.categoryModalVisibility}
            onValueChange={this.selectCategory}
            onClose={this.closeCategoryModal}
            submitButtonText="Done"
            selectedValue={this.state.category.name}
            fixtures={this.props.categories}
            isProductCreation
          />

          {this.state.subcategoryOptions.length > 1 && (
            <ModalPicker
              showPicker={this.state.subcategoryModalVisibility}
              onValueChange={this.selectSubcategory}
              onClose={this.closeSubCategoryModal}
              submitButtonText="Done"
              selectedValue={this.state.subcategory.name}
              fixtures={this.state.subcategoryOptions}
              isProductCreation
            />
          )}

          {this.state.sizeOptions.length > 1 && (
            <ModalPicker
              sizes
              showPicker={this.state.sizeModalVisibility}
              onValueChange={this.selectSize}
              onClose={this.closeSizeModal}
              submitButtonText="Done"
              selectedValue={this.state.size.size}
              fixtures={this.state.sizeOptions}
            />
          )}
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

const mapStateToProps = state => ({
  sizes: state.static.snippets.sizes,
  categories: state.inventory.categories.data.results,
});

NewListingManualFinalizationScreen.propTypes = {
  product: PropTypes.shape({
    name: PropTypes.string.isRequired,
    photos: PropTypes.arrayOf(PropTypes.string).isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string).isRequired,
    brand_id: PropTypes.number.isRequired,
    sku: PropTypes.string.isRequired,
  }).isRequired,
  sizes: PropTypes.shape({
    clothingSizes: PropTypes.arrayOf(
      PropTypes.shape({
        size: PropTypes.string.isRequired,
      }).isRequired,
    ).isRequired,
    pantSizes: PropTypes.arrayOf(
      PropTypes.shape({
        size: PropTypes.string.isRequired,
      }).isRequired,
    ).isRequired,
    accessorySizes: PropTypes.arrayOf(
      PropTypes.shape({
        size: PropTypes.string.isRequired,
      }).isRequired,
    ),
    shoeSizes: PropTypes.arrayOf(
      PropTypes.shape({
        size: PropTypes.string.isRequired,
      }).isRequired,
    ).isRequired,
  }).isRequired,
  categories: PropTypes.arrayOf(
    PropTypes.shape({ name: PropTypes.string.isRequired }).isRequired,
  ).isRequired,
};

export default connect(
  mapStateToProps,
  null,
)(NewListingManualFinalizationScreen);
