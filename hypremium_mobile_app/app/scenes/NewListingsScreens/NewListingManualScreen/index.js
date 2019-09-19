import React, { PureComponent } from 'react';
import {
  TouchableWithoutFeedback,
  View,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { connect } from 'react-redux';
import MaterialTextField from '../../../components/Base/TextInputs/MaterialTextField';
import WhiteButton from '../../../components/Base/Buttons/WhiteButton';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import ProductImageUpload from '../../../components/Base/Buttons/ProductImageUpload';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import ModalPicker from '../../../components/Base/Modals/ModalPicker';
import Routes from '../../../navigation/NavigationRouter/RouteActions/Routes';
import { triggerHapticFeedback } from '../../../lib/utils/DeviceUtils';
import { oneButtonAlert } from '../../../lib/utils/AlertUtils';
import Colors from '../../../themes/Colors';
import styles from './styles';

class NewListingManualScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      photos: {
        photos: [],
        photos_original: [],
        photos_iphone: [],
        photos_thumb: [],
      },
      photosError: false,
      productName: '',
      productError: false,
      sku: '',
      brand: { name: 'Choose Brand' },
      brandError: false,
      loading: false,
      brandsModalVisibility: false,
    };

    this.updatePhotos = this.updatePhotos.bind(this);
    this.navigateToProductFinalization = this.navigateToProductFinalization.bind(
      this,
    );
    this.formIsIncomplete = this.formIsIncomplete.bind(this);
    this.toggleModal = this.toggleModal.bind(this);
    this.updateBrand = this.updateBrand.bind(this);
    this.openModal = this.openModal.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewListingManualScreen');
  }

  onChangeText(key, value) {
    this.setState({ [key]: value }, this.setNextButtonState);
  }

  formIsIncomplete() {
    return (
      !this.state.brand.id ||
      this.state.photos.photos_thumb.length === 0 ||
      !this.state.productName
    );
  }

  async navigateToProductFinalization() {
    if (this.formIsIncomplete()) {
      const { photos, productName, brand } = this.state;
      this.setState(
        {
          photosError: photos.photos_thumb.length === 0,
          productError: !productName,
          brandError: !brand.id,
        },
        () => {
          const { photosError, productError, brandError } = this.state;
          triggerHapticFeedback();
          oneButtonAlert(
            'Form incomplete.',
            `${photosError ? 'You must attach at least one photo. ' : ''}${
              productError ? 'You must have a product name. ' : ''
            }${brandError ? 'You must select a brand.' : ''}`,
            {
              text: 'OK',
              onPress: () => {},
            },
          );
        },
      );
    } else {
      this.setState({ loading: true });
      const product = {
        name: this.state.productName,
        brand_id: this.state.brand.id,
        sku: this.state.sku,
      };

      try {
        await Navigation.push(this.props.componentId, {
          component: {
            name: Routes.NewListingManualFinalization,
            passProps: { product, photos: this.state.photos },
            options: {
              bottomTabs: {
                visible: false,
              },
            },
          },
        });

        this.setState({ loading: false });
      } catch (err) {
        reportError(err);
        this.setState({ loading: false });
      }
    }
  }

  updatePhotos(photos) {
    this.setState({ photos });
  }

  openModal() {
    this.setState({
      brandsModalVisibility: true,
    });
  }

  toggleModal() {
    const { brands } = this.props;
    const brand =
      this.state.brand.name === 'Choose Brand'
        ? brands
        : brands.filter(item => item.name === this.state.brand.name);

    this.setState({
      brand: brand[0],
      brandsModalVisibility: false,
    });
  }

  updateBrand(name) {
    this.setState({ brand: { name } });
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAwareScrollView
          style={styles.container}
          contentInsetAdjustmentBehavior="never"
        >
          <SettingsNavBar
            headerText="New Product"
            componentId={this.props.componentId}
          />
          <ProductImageUpload
            photos={this.state.photos}
            photoUploadedCompleted={this.updatePhotos}
            errorFeedback={this.state.photosError}
          />
          <View style={styles.inputContainer}>
            <MaterialTextField
              height="100%"
              placeholder="Product Name"
              value={this.state.productName}
              onChangeText={text => this.onChangeText('productName', text)}
              returnKeyType="next"
              onSubmitEditing={() => this.skuInput.refs.skuInput.focus()}
              errorFeedback={this.state.productError}
            />
          </View>
          <View style={styles.inputContainer}>
            <MaterialTextField
              height="100%"
              placeholder="SKU"
              value={this.state.sku}
              onChangeText={text => this.onChangeText('sku', text)}
              returnKeyType="next"
              ref={input => {
                this.skuInput = input;
              }}
              refInner="skuInput"
              onSubmitEditing={this.openModal}
              optional
            />
          </View>
          <TouchableOpacity
            onPress={this.openModal}
            style={styles.inputContainer}
          >
            <MaterialTextField
              height="100%"
              fontColor={
                this.state.brand.name === 'Choose Brand'
                  ? Colors.HLighterGray
                  : Colors.black
              }
              value={this.state.brand.name}
              editable={false}
              returnKeyType="next"
              errorFeedback={this.state.brandError}
            />
          </TouchableOpacity>
          <View style={styles.nextButtonContainer}>
            <WhiteButton
              text="NEXT"
              onPress={this.navigateToProductFinalization}
              isLoading={this.state.loading}
            />
          </View>
          <ModalPicker
            showPicker={this.state.brandsModalVisibility}
            onValueChange={this.updateBrand}
            onClose={this.toggleModal}
            onBackDropPress={this.toggleModal}
            submitButtonText="Done"
            selectedValue={this.state.brand.name}
            fixtures={this.props.brands}
            isProductCreation
          />
        </KeyboardAwareScrollView>
      </TouchableWithoutFeedback>
    );
  }
}

NewListingManualScreen.propTypes = {
  brands: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  brands: state.inventory.brands.data.results,
});

export default connect(
  mapStateToProps,
  null,
)(NewListingManualScreen);
