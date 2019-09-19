import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Alert, Keyboard } from 'react-native';
import PropTypes from 'prop-types';
import BillingAddressFormView from './Views';

class BillingAddressForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      addressOne: '',
      addressTwo: '',
      zip: '',
      zipIsValid: false,
      zipError: '',
      city: '',
      state: '',
      country: 'United States', // TODO check what the country code looks like
      isValid: false,
      defaultAddressOn: false,
      stateModalVisible: false,
    };

    this.onChangeAddressOne = this.onChangeAddressOne.bind(this);
    this.onChangeAddressTwo = this.onChangeAddressTwo.bind(this);
    this.onChangeCity = this.onChangeCity.bind(this);
    this.onChangeZip = this.onChangeZip.bind(this);
    this.onChangeState = this.onChangeState.bind(this);
    this.showStateModal = this.showStateModal.bind(this);
    this.hideStateModal = this.hideStateModal.bind(this);
    this.toggleDefaultAddress = this.toggleDefaultAddress.bind(this);
  }

  onChangeAddressOne(addressOne) {
    this.setState({ addressOne }, () => {
      this.validateAllData();
    });
  }

  onChangeAddressTwo(addressTwo) {
    this.setState({ addressTwo }, () => {
      this.validateAllData();
    });
  }

  onChangeCity(city) {
    this.setState({ city }, () => {
      this.validateAllData();
    });
  }

  onChangeZip(zip) {
    const zipIsValid = zip.length === 5 || zip.length === 0;
    const zipError = zipIsValid ? '' : 'Invalid Zip';

    this.setState({ zip, zipIsValid, zipError }, () => {
      this.validateAllData();
    });
  }

  onChangeState(state) {
    this.setState({ state }, () => {
      this.validateAllData();
    });
  }

  validateAllData() {
    const {
      zipIsValid,
      addressOne,
      addressTwo,
      zip,
      state,
      city,
      country,
    } = this.state;

    const isValid =
      zipIsValid &&
      addressOne.length > 0 &&
      state.length === 2 &&
      city.length > 0;

    this.setState({ isValid });
    if (isValid) {
      this.props.handleBillingAddressUpdate({
        addressOne,
        addressTwo,
        city,
        state,
        zip,
        country,
      });
    }
  }

  async toggleDefaultAddress() {
    const { defaultAddressID, addresses } = this.props;
    if (defaultAddressID === 0) {
      Alert.alert('Sorry', 'You do not have any addresses on file.', [
        { text: 'OK' },
      ]);
      return;
    }

    await this.setState({ defaultAddressOn: !this.state.defaultAddressOn });
    const { defaultAddressOn } = this.state;

    if (defaultAddressOn) {
      const [defaultAddress] = addresses.filter(
        address => address.id === defaultAddressID,
      );
      await this.setState({
        addressOne: defaultAddress.street_address,
        addressTwo: defaultAddress.secondary_address,
        zip: defaultAddress.zip,
        city: defaultAddress.city,
        state: defaultAddress.state,
        isValid: true,
        zipIsValid: true,
      });
      this.validateAllData();
    } else {
      this.setState({
        addressOne: '',
        addressTwo: '',
        zip: '',
        city: '',
        state: '',
        isValid: false,
        zipIsValid: false,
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

  render() {
    return (
      <BillingAddressFormView
        inputAccessoryOnPress={this.props.inputAccessoryOnPress}
        addressOne={this.state.addressOne}
        addressTwo={this.state.addressTwo}
        zip={this.state.zip}
        city={this.state.city}
        state={this.state.state}
        // onChange handlers
        onChangeAddressOne={this.onChangeAddressOne}
        onChangeAddressTwo={this.onChangeAddressTwo}
        onChangeCity={this.onChangeCity}
        onChangeZip={this.onChangeZip}
        onChangeState={this.onChangeState}
        // validators
        zipError={this.state.zipError}
        isValid={this.state.isValid}
        toggleDefaultAddress={this.toggleDefaultAddress}
        defaultAddressOn={this.state.defaultAddressOn}
        savingCardIsLoading={this.props.savingCardIsLoading}
        defaultAddressID={this.props.defaultAddressID}
        // state modal
        stateModalVisible={this.state.stateModalVisible}
        showStateModal={this.showStateModal}
        hideStateModal={this.hideStateModal}
      />
    );
  }
}

BillingAddressForm.propTypes = {
  handleBillingAddressUpdate: PropTypes.func.isRequired,
  inputAccessoryOnPress: PropTypes.func.isRequired,
  savingCardIsLoading: PropTypes.bool.isRequired,
  defaultAddressID: PropTypes.number.isRequired,
};

const mapStateToProps = state => ({
  addresses: state.shipping.addresses.data.results,
  defaultAddressID: state.user.data.defaultAddress,
});

export default connect(
  mapStateToProps,
  null,
)(BillingAddressForm);
