import React, { PureComponent } from 'react';
import {
  TouchableWithoutFeedback,
  View,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import styles from './styles';
import WhiteButton from '../../../../components/Base/Buttons/WhiteButton';
import { Colors } from '../../../../themes';
import { createProduct } from '../../../../redux/Inventory/Products/actions';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';
import ProductImageUpload from '../../../../components/Base/Buttons/ProductImageUpload';
import MaterialTextField from '../../../../components/Base/TextInputs/MaterialTextField';
import SettingsNavBar from '../../../../components/Base/NavBars/SettingsNavBar';
import ModalPicker from '../../../../components/Base/Modals/ModalPicker';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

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
      subcategoryOptions: [],
      subcategory: { name: 'Choose Subcategory' },
    });
  }

  closeCategoryModal() {
    const category =
      this.state.category.name === 'Choose Category'
        ? this.props.categories
        : this.props.categories.filter(
            item => item.name === this.state.category.name,
          );

    const { subcategories: subcategoryOptions } = category[0];

    this.setState({
      categoryModalVisibility: false,
      category: category[0],
      sizeOptions: [],
      subcategoryOptions,
      subcategory: { name: 'Choose Subcategory' },
      size: { size: 'Choose Size' },
    });
    this.setNextButtonState();
  }

  selectSubcategory(name) {
    this.setState({
      subcategory: { name },
      sizeOptions: [],
      size: { size: 'Choose Size' },
    });
  }

  closeSubCategoryModal() {
    const subcategory =
      this.state.subcategory.name === 'Choose Subcategory'
        ? this.state.subcategoryOptions
        : this.state.subcategoryOptions.filter(
            item => item.name === this.state.subcategory.name,
          );

    this.setState(
      {
        subcategoryModalVisibility: false,
        sizeOptions: this.props.sizes[subcategory[0].name],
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
    if (this.state.size.size === 'Choose Size') {
      this.setState({
        size: this.state.sizeOptions[0],
      });
    }

    this.setState({ sizeModalVisibility: false }, this.setNextButtonState);
  }

  async navigateToPackaging() {
    const { dispatch } = this.props;
    this.setState({ loading: true });

    const productObject = {
      ...this.props.product,
      ...this.props.photos,
      category_id: this.state.category.id,
      subcategory_id: this.state.subcategory.id,
    };

    const userPhotos = [
      { title: 'Front', base64: 'Front', url: 'Front' },
      { title: 'Back', base64: 'Back', url: 'Back' },
      { title: 'Side', base64: 'Side', url: 'Side' },
    ];

    try {
      const product = await dispatch(createProduct(productObject));
      const newListing = {};
      newListing.size = this.state.size.size;
      newListing.userPhotos = userPhotos;
      newListing.isNew = true;
      newListing.defectsArray = ['No Defects'];

      Navigation.push(this.props.componentId, {
        component: {
          name: Routes.NewListingPackagingScreen,
          passProps: { product, newListing, isManual: true },
          options: {
            bottomTabs: { visible: false },
          },
        },
      });

      this.setState({ loading: false });
    } catch (err) {
      reportError(err);
      this.setState({ loading: false });
    }
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <SettingsNavBar
            headerText="New Product"
            componentId={this.props.componentId}
          />
          <ProductImageUpload
            disabled
            photos={this.props.photos}
            photoUploadedCompleted={this.updatePhotos}
          />
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={() => this.showModal('categoryModalVisibility')}
            disabled={this.state.size.size === 'Choose Category'}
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
            disabled={this.state.category.name === 'Choose Category'}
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
            disabled={this.state.subcategory.name === 'Choose Subcategory'}
            onPress={() => {
              this.showModal('sizeModalVisibility');
            }}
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
          {this.state.sizeOptions.length > 0 && (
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
    brand_id: PropTypes.number.isRequired,
    sku: PropTypes.string.isRequired,
  }).isRequired,
  photos: PropTypes.shape({
    photos: PropTypes.arrayOf(PropTypes.string).isRequired,
    photos_original: PropTypes.arrayOf(PropTypes.string).isRequired,
    photos_iphone: PropTypes.arrayOf(PropTypes.string).isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  sizes: PropTypes.objectOf(
    PropTypes.objectOf(
      PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    ),
  ).isRequired,
  categories: PropTypes.arrayOf(
    PropTypes.shape({ name: PropTypes.string.isRequired }).isRequired,
  ).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default connect(
  mapStateToProps,
  null,
)(NewListingManualFinalizationScreen);
