import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Alert, Keyboard } from 'react-native';
import { connect } from 'react-redux';
import {
  postAddress,
  refreshAddresses,
  updateAddress,
} from '../../../redux/Shipping/Addresses/actions';
import { Colors } from '../../../themes/index';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';
import { updateUserDefaultAddress } from '../../../redux/User/Data/actions';
import AddAddressFormView from './AddAddressFormView';
import { oneButtonAlert } from '../../../lib/utils/AlertUtils';
import { validateState } from '../../../lib/utils/AddressUtils';

class AddAddressForm extends PureComponent {
  constructor(props) {
    super(props);

    let { addressLabel } = props.shippingAddressData;
    const {
      streetAddress,
      secondaryAddress,
      city,
      zip,
      state,
    } = props.shippingAddressData;

    if (props.addresses.length === 0) {
      addressLabel = 'Home';
    } else if (addressLabel === null || addressLabel === undefined) {
      addressLabel = '';
    }

    this.state = {
      addressLabel,
      streetAddress,
      secondaryAddress,
      city,
      state, // TODO All these fields should be nested in an object titled shippingAddressData, or whatever you wanna call it
      zip,
      addressee: props.addressee,
      stateModalVisible: false,
      loading: false,
    };

    this.formComplete = this.formComplete.bind(this);
    this.saveAddress = this.saveAddress.bind(this);
    this.hideStateModal = this.hideStateModal.bind(this);
    this.showStateModal = this.showStateModal.bind(this);
    this.handleZipChange = this.handleZipChange.bind(this);
    this.addressLabelChanged = this.addressLabelChanged.bind(this);
    this.cityChanged = this.cityChanged.bind(this);
    this.zipChanged = this.zipChanged.bind(this);
    this.secondaryAddressChanged = this.secondaryAddressChanged.bind(this);
    this.streetAddressChanged = this.streetAddressChanged.bind(this);
    this.stateModalClosed = this.stateModalClosed.bind(this);
    this.stateChanged = this.stateChanged.bind(this);
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.shippingAddressData !== this.props.shippingAddressData) {
      if (nextProps.sellerRegistrationLoading) {
        this.setState({ loading: true });
      }
      const {
        streetAddress,
        city,
        state,
        zip,
        secondaryAddress,
      } = nextProps.shippingAddressData; // TODO why not consolidate all variables into an object in state...
      if (state === undefined) {
        // TODO purpose of this placement? Why not put it on line 58
        return;
      }
      this.setState({
        streetAddress: streetAddress.split(',').join(' '),
        city,
        state,
        zip,
        secondaryAddress, // TODO so you don't have to have all these (see 2 TODo's above)
      });
    }
  }

  showStateModal() {
    this.setState({ stateModalVisible: true });
    Keyboard.dismiss();
  }

  hideStateModal() {
    this.setState({ stateModalVisible: false });
  }

  formComplete() {
    return (
      this.state.addressLabel.length > 0 &&
      this.state.streetAddress.length > 0 &&
      this.state.city.length > 0 &&
      this.state.state.length > 0 &&
      this.state.zip.length === 5
    );
  }

  alertAddressError() {
    let message = 'Please verify all fields are correct';

    if (this.state.zip.length !== 5) {
      message = 'Invalid zip. Please verify it is correct.';
    } else if (!validateState(this.state.state)) {
      message = 'Invalid state selected. Please verify it is correct.';
    } else if (this.state.addressLabel.length < 1) {
      message = 'Please add a label to save the address.';
    }

    Alert.alert('Address Changes', message);
  }

  async updateAndRefreshAddresses(newAddress) {
    const { dispatch, uuid } = this.props;
    await dispatch(refreshAddresses(uuid));

    this.setState({ loading: false });
    if (this.props.isSellerRegistration) {
      return this.props.addedAddress(newAddress);
    }
    return this.props.close(newAddress);
  }

  async saveAddress() {
    if (this.formComplete()) {
      const { dispatch, uuid, addresses, editingAddress } = this.props;
      this.setState({ loading: true });
      const address = {
        user_id: uuid,
        label: this.state.addressLabel,
        addressee: this.state.addressee,
        street_address: this.state.streetAddress.split(',').join(' '),
        secondary_address: this.state.secondaryAddress,
        city: this.state.city,
        state: this.state.state,
        zip: this.state.zip,
        country: 'United States',
      };

      try {
        if (editingAddress) {
          address.id = this.props.shippingAddressData.id;
          const newAddress = await dispatch(updateAddress(address));
          this.updateAndRefreshAddresses(newAddress);
          return;
        }

        const newAddress = await dispatch(postAddress(address));
        if (addresses.length === 0) {
          await dispatch(updateUserDefaultAddress(uuid, newAddress.id));
        }
        this.updateAndRefreshAddresses(newAddress);
      } catch (err) {
        this.setState({ loading: false });
        const message = reportError(err);
        oneButtonAlert('', message, { text: 'continue' });
      }
    } else {
      this.alertAddressError();
    }
  }

  handleZipChange(text) {
    this.setState({ zip: text }, () => {
      if (this.state.zip.length === 5) {
        Keyboard.dismiss();
      }
    });
  }

  addressLabelChanged(addressLabel) {
    this.setState({ addressLabel });
  }

  streetAddressChanged(streetAddress) {
    this.setState({
      streetAddress: streetAddress.split(',').join(' '),
    });
  }

  secondaryAddressChanged(secondaryAddress) {
    this.setState({ secondaryAddress });
  }

  cityChanged(city) {
    this.setState({ city });
  }

  stateChanged(state) {
    this.setState({ state });
  }

  zipChanged(zip) {
    this.setState({ zip });
  }

  stateModalClosed() {
    this.setState({ stateModalVisible: false });
  }

  render() {
    return (
      <AddAddressFormView
        isPaymentCheckout={this.props.isPaymentCheckout}
        backArrowIsVisible={this.props.backArrowIsVisible}
        isSellerRegistration={this.props.isSellerRegistration}
        isDark={this.props.isDark}
        close={this.props.close}
        tintColor={this.props.isDark ? Colors.charcoal : Colors.white}
        loading={this.state.loading}
        state={this.state.state}
        stateChanged={this.stateChanged}
        stateModalVisible={this.state.stateModalVisible}
        streetAddress={this.state.streetAddress}
        stateModalClosed={this.stateModalClosed}
        streetAddressChanged={this.streetAddressChanged}
        secondaryAddress={this.state.secondaryAddress}
        secondaryAddressChanged={this.secondaryAddressChanged}
        zip={this.state.zip}
        zipChanged={this.zipChanged}
        city={this.state.city}
        cityChanged={this.cityChanged}
        showStateModal={this.showStateModal}
        addressLabel={this.state.addressLabel}
        addressLabelChanged={this.addressLabelChanged}
        saveAddress={this.saveAddress}
        hideStateModal={this.hideStateModal}
        marginTop={this.props.marginTop}
      />
    );
  }
}

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
  addressee: state.user.data.fullName,
  addresses: state.shipping.addresses.data.results,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

AddAddressForm.propTypes = {
  uuid: PropTypes.string.isRequired,
  addressee: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  close: PropTypes.func.isRequired,
  addedAddress: PropTypes.func,
  isDark: PropTypes.bool,
  isPaymentCheckout: PropTypes.bool,
  isSellerRegistration: PropTypes.bool,
  shippingAddressData: PropTypes.shape({
    streetAddress: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    zip: PropTypes.string,
    secondaryAddress: PropTypes.string,
    id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  }).isRequired,
  sellerRegistrationLoading: PropTypes.bool,
  addresses: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      label: PropTypes.string,
      street_address: PropTypes.string,
      secondary_address: PropTypes.string,
      city: PropTypes.string,
      state: PropTypes.string,
      zip: PropTypes.string,
    }),
  ).isRequired,
  marginTop: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  editingAddress: PropTypes.bool.isRequired,
  backArrowIsVisible: PropTypes.bool,
};

AddAddressForm.defaultProps = {
  isDark: false,
  isSellerRegistration: false,
  isPaymentCheckout: false,
  marginTop: 0,
  addedAddress: () => {},
  sellerRegistrationLoading: false,
  backArrowIsVisible: false,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(AddAddressForm);
