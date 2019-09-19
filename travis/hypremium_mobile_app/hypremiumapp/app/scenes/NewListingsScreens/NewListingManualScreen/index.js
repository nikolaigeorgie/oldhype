import React, { PureComponent } from 'react';
import {
  TouchableWithoutFeedback,
  View,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import MaterialTextField from '../../../components/Base/TextInputs/MaterialTextField';
import WhiteButton from '../../../components/Base/Buttons/WhiteButton';
import { reportError } from '../../../redux/Errors/actions';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import ProductImageUpload from '../../../components/Base/Buttons/ProductImageUpload';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import styles from './styles';
import ModalPicker from '../../../components/Base/Modals/ModalPicker';

class NewListingManualScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      productName: '',
      sku: '',
      brand: { name: '' },
      loading: false,
      photos: [],
      brandsModalVisibility: false,
    };

    this.updatePhotos = this.updatePhotos.bind(this);
    this.navigateToProductFinalization = this.navigateToProductFinalization.bind(
      this,
    );
    this.setNextButtonState = this.setNextButtonState.bind(this);
    this.toggleModal = this.toggleModal.bind(this);
    this.updateBrand = this.updateBrand.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewListingManualScreen');
  }

  onChangeText(key, value) {
    this.setState({ [key]: value }, this.setNextButtonState);
  }

  setNextButtonState() {
    if (
      this.state.brand.name !== '' &&
      this.state.sku !== '' &&
      this.state.photos.length !== 0 &&
      this.state.productName !== ''
    ) {
      this.setState({ nextButtonEnabled: true });
    } else {
      this.setState({ nextButtonEnabled: false });
    }
  }

  async navigateToProductFinalization() {
    const { dispatch } = this.props;
    this.setState({ loading: true });
    const product = {
      name: this.state.productName,
      photos: this.state.photos,
      photos_thumb: this.state.photos,
      brand_id: this.state.brand.id,
      sku: this.state.sku,
    };

    try {
      NavigationActions.manualListingFinalization({ product });
      this.setState({ loading: false });
    } catch (err) {
      await dispatch(reportError(err.message));
      this.setState({ loading: false });
    }
  }

  updatePhotos(photo) {
    this.setState({ photos: [photo] });
    this.setNextButtonState();
  }

  toggleModal() {
    this.setState({ brandsModalVisibility: !this.state.brandsModalVisibility });
    const brand = this.props.brands.filter(
      item => item.name === this.state.brand.name,
    );
    if (!brand[0]) return;
    this.setState({
      brand: brand[0],
    });
    this.setNextButtonState();
  }

  updateBrand(name) {
    this.setState({ brand: { name } });
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <SettingsNavBar headerText="New Product" />
          <ProductImageUpload
            photos={this.state.photos}
            photoUploadedCompleted={this.updatePhotos}
          />
          <View style={styles.inputContainer}>
            <MaterialTextField
              height="100%"
              placeholder="Product Name"
              value={this.state.productName}
              onChangeText={text => this.onChangeText('productName', text)}
              returnKeyType="next"
              onSubmitEditing={() => this.skuInput.refs.skuInput.focus()}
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
              onSubmitEditing={() => this.brandInput.refs.brandInput.focus()}
            />
          </View>
          <TouchableOpacity
            disabled={this.state.brand === 'Choose Brand'}
            onPress={this.toggleModal}
            style={styles.inputContainer}
          >
            <MaterialTextField
              placeholder="Choose Brand"
              height="100%"
              value={this.state.brand.name}
              editable={false}
              ref={input => {
                this.brandInput = input;
              }}
              refInner="brandInput"
              returnKeyType="next"
            />
          </TouchableOpacity>
          <View style={styles.nextButtonContainer}>
            <WhiteButton
              text="NEXT"
              onPress={this.navigateToProductFinalization}
              disabled={!this.state.nextButtonEnabled}
              isLoading={this.state.loading}
            />
          </View>
          <ModalPicker
            showPicker={this.state.brandsModalVisibility}
            onValueChange={this.updateBrand}
            onClose={this.toggleModal}
            submitButtonText="Done"
            selectedValue={this.state.brand.name}
            fixtures={this.props.brands}
            isProductCreation
          />
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

NewListingManualScreen.propTypes = {
  brands: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

const mapStateToProps = state => ({
  brands: state.inventory.brands.data.results,
});

export default connect(
  mapStateToProps,
  null,
)(NewListingManualScreen);
