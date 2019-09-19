import React, { Component } from 'react';
import { View, TouchableOpacity, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../../themes';
import styles from './styles';
import HTextField from '../../../TextInputs/HTextField';
import InputAccessoryButton from '../../../Buttons/InputAccessoryButton';
import Fixtures from '../../../../../lib/utils/Fixtures';
import ModalPicker from '../../../Modals/ModalPicker';

class BillingAddressFormView extends Component {
  constructor(props) {
    super(props);

    this.toggleDefaultAddress = this.toggleDefaultAddress.bind(this);
    this.registerAddressOneRef = this.registerAddressOneRef.bind(this);
    this.registerAddressTwoRef = this.registerAddressTwoRef.bind(this);
    this.registerCityRef = this.registerCityRef.bind(this);
    this.focusAddressTwo = this.focusAddressTwo.bind(this);
    this.focusCity = this.focusCity.bind(this);
  }

  registerAddressOneRef(ref) {
    this.addressOneRef = ref;
  }

  registerAddressTwoRef(ref) {
    this.addressTwoRef = ref;
  }

  registerCityRef(ref) {
    this.cityRef = ref;
  }

  focusAddressTwo() {
    this.addressTwoRef.focus();
  }

  focusCity() {
    this.cityRef.focus();
  }

  toggleDefaultAddress() {
    if (this.props.defaultAddressID > 0) {
      this.addressOneRef.focus();
    }
    this.props.toggleDefaultAddress();
  }

  render() {
    const inputAccessoryID = 'billingAddressInputButtonID';
    return (
      <View style={styles.mainContainer}>
        <TouchableOpacity
          onPress={this.toggleDefaultAddress}
          style={styles.toggleButton}
        >
          <Text style={styles.addressFillButton}>{`USE ${
            this.props.defaultAddressOn ? 'NEW' : 'DEFAULT'
          } ADDRESS`}</Text>
        </TouchableOpacity>
        <HTextField
          passedRef={this.registerAddressOneRef}
          onChangeText={this.props.onChangeAddressOne}
          value={this.props.addressOne}
          label="Billing Address"
          autoCapitalize="words"
          inputAccessoryViewID={inputAccessoryID}
          onSubmitEditing={this.focusAddressTwo}
        />
        <HTextField
          passedRef={this.registerAddressTwoRef}
          onChangeText={this.props.onChangeAddressTwo}
          value={this.props.addressTwo}
          label="Billing Address 2 (optional)"
          autoCapitalize="words"
          inputAccessoryViewID={inputAccessoryID}
          onSubmitEditing={this.focusCity}
        />
        <View style={styles.cityStateAndZipContainer}>
          <View style={styles.thirdContainer}>
            <HTextField
              passedRef={this.registerCityRef}
              onChangeText={this.props.onChangeCity}
              value={this.props.city}
              label="City"
              autoCapitalize="words"
              inputAccessoryViewID={inputAccessoryID}
              onSubmitEditing={this.props.showStateModal}
            />
          </View>
          <View style={styles.thirdContainer}>
            <TouchableOpacity onPress={this.props.showStateModal}>
              <HTextField
                onChangeText={null}
                value={this.props.state}
                label="State"
                editable={false}
                renderAccessory={() => (
                  <View style={styles.arrowContainer}>
                    <Image
                      source={Images.downArrow}
                      style={styles.dropDownArrow}
                      resizeMode="contain"
                    />
                  </View>
                )}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.thirdContainer}>
            <HTextField
              onChangeText={this.props.onChangeZip}
              value={this.props.zip}
              label="Zip"
              errorText={this.props.zipError}
              maxLength={5}
              keyboardType="numeric"
              inputAccessoryViewID={inputAccessoryID}
            />
          </View>
        </View>
        <HTextField
          onChangeText={() => {}} // US only for now.
          value="United States"
          label="Country"
          editable={false}
        />
        <InputAccessoryButton
          onPress={this.props.inputAccessoryOnPress}
          nativeID={inputAccessoryID}
          isValid={this.props.isValid}
          disabled={!this.props.isValid || this.props.savingCardIsLoading}
          text="SAVE CARD"
          isLoading={this.props.savingCardIsLoading}
        />
        <ModalPicker
          selectedValue={this.props.state}
          onValueChange={this.props.onChangeState}
          onClose={this.props.hideStateModal}
          showPicker={this.props.stateModalVisible}
          fixtures={Fixtures.getStateAbbreviations()}
          onBackDropPress={this.props.hideStateModal}
        />
      </View>
    );
  }
}

BillingAddressFormView.propTypes = {
  addressOne: PropTypes.string.isRequired,
  onChangeAddressOne: PropTypes.func.isRequired,
  addressTwo: PropTypes.string.isRequired,
  onChangeAddressTwo: PropTypes.func.isRequired,
  city: PropTypes.string.isRequired,
  onChangeCity: PropTypes.func.isRequired,
  zip: PropTypes.string.isRequired,
  onChangeZip: PropTypes.func.isRequired,
  state: PropTypes.string.isRequired,
  onChangeState: PropTypes.func.isRequired,
  zipError: PropTypes.string.isRequired,
  inputAccessoryOnPress: PropTypes.func.isRequired,
  isValid: PropTypes.bool.isRequired,
  toggleDefaultAddress: PropTypes.func.isRequired,
  defaultAddressOn: PropTypes.bool.isRequired,
  savingCardIsLoading: PropTypes.bool.isRequired,
  defaultAddressID: PropTypes.number.isRequired,
  // state modal
  showStateModal: PropTypes.func.isRequired,
  stateModalVisible: PropTypes.bool.isRequired,
  hideStateModal: PropTypes.func.isRequired,
};

export default BillingAddressFormView;
