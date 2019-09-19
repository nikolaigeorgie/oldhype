import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import {
  Keyboard,
  View,
  Text,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import styles from './styles';
import MaterialTextField from '../../../Base/TextInputs/MaterialTextField/index';
import ModalPicker from '../../../Base/Modals/ModalPicker/index';
import SettingsModalButton from '../../../Base/Buttons/SettingsModalButton/index';
import WhiteButton from '../../../Base/Buttons/WhiteButton/index';
import { Colors, Fonts } from '../../../../themes/index';
import Fixtures from '../../../../lib/utils/Fixtures';
import Images from '../../../../themes/Images';
import BackButton from '../../../Base/Buttons/BackButton';

class AddAddressFormView extends PureComponent {
  renderButton() {
    if (this.props.isDark) {
      return (
        <SettingsModalButton
          style={styles.saveButton}
          buttonText="SAVE"
          onPress={this.props.saveAddress}
          isLoading={this.props.loading}
        />
      );
    }
    return (
      <View style={styles.whiteSaveButton}>
        <WhiteButton
          text="SAVE"
          onPress={this.props.saveAddress}
          isLoading={this.props.loading}
        />
      </View>
    );
  }

  renderBackButton() {
    if (this.props.backArrowIsVisible || this.props.isPaymentCheckout) {
      return (
        <BackButton image={Images.backArrowIcon} onPress={this.props.close} />
      );
    }
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View
          style={[
            styles.container,
            {
              marginTop: !this.props.backArrowIsVisible && this.props.marginTop,
            },
          ]}
        >
          {this.renderBackButton()}
          {this.props.isPaymentCheckout && (
            <Text style={styles.headerLabel}>Address</Text>
          )}
          <View style={{ flex: 1 }}>
            <View style={[styles.fieldContainer, { paddingTop: '7%' }]}>
              <View style={styles.streetAddressInput}>
                <MaterialTextField
                  isDark={this.props.isDark}
                  tintColor={this.props.tintColor}
                  autoCorrect={false}
                  autoCapitalize="none"
                  width="100%"
                  height="100%"
                  fontFamily={
                    this.props.streetAddress.length > 0
                      ? Fonts.type.medium
                      : Fonts.type.black
                  }
                  borderRadius={5}
                  marginLeft={10}
                  returnKeyType="next"
                  keyboardType="default"
                  value={this.props.streetAddress}
                  placeholder="Address"
                  onFocus={this.props.hideStateModal}
                  onChangeText={this.props.streetAddressChanged}
                  onSubmitEditing={() => this.secondaryAddressInput.focus()}
                />
              </View>
              <View style={styles.secondaryAddress}>
                <MaterialTextField
                  keyboardType="default"
                  isDark={this.props.isDark}
                  tintColor={this.props.isDark ? Colors.charcoal : Colors.white}
                  autoCorrect={false}
                  fontFamily={
                    this.props.secondaryAddress.length > 0
                      ? Fonts.type.medium
                      : Fonts.type.black
                  }
                  returnKeyType="next"
                  autoCapitalize="none"
                  value={`${this.props.secondaryAddress}`}
                  placeholder="Apt #"
                  borderRadius={5}
                  width="100%"
                  marginLeft={10}
                  height="100%"
                  refInner={input => {
                    this.secondaryAddressInput = input;
                  }}
                  onFocus={this.props.hideStateModal}
                  onChangeText={this.props.secondaryAddressChanged}
                  onSubmitEditing={() => this.zipInput.focus()}
                />
              </View>
            </View>

            <View style={[styles.fieldContainer, { paddingTop: '7%' }]}>
              <View style={styles.shortInputContainer}>
                <MaterialTextField
                  keyboardType="numeric"
                  isDark={this.props.isDark}
                  tintColor={this.props.tintColor}
                  autoCorrect={false}
                  fontFamily={
                    this.props.zip > 0 ? Fonts.type.medium : Fonts.type.black
                  }
                  returnKeyType="next"
                  autoCapitalize="none"
                  value={`${this.props.zip}`}
                  placeholder="ZIP"
                  borderRadius={5}
                  width="100%"
                  marginLeft={10}
                  height="100%"
                  refInner={ref => {
                    this.zipInput = ref;
                  }}
                  onFocus={this.props.hideStateModal}
                  onChangeText={this.props.zipChanged}
                  onSubmitEditing={() => this.cityInput.focus()}
                  maxLength={5}
                />
              </View>
              <View style={styles.longInputContainer}>
                <MaterialTextField
                  keyboardType="default"
                  isDark={this.props.isDark}
                  tintColor={this.props.tintColor}
                  autoCorrect={false}
                  fontFamily={
                    this.props.city.length > 0
                      ? Fonts.type.medium
                      : Fonts.type.black
                  }
                  returnKeyType="next"
                  autoCapitalize="none"
                  placeholder="City"
                  borderRadius={5}
                  width="100%"
                  height="100%"
                  marginLeft={10}
                  refInner={input => {
                    this.cityInput = input;
                  }}
                  onFocus={this.props.hideStateModal}
                  value={this.props.city}
                  onChangeText={this.props.cityChanged}
                  onSubmitEditing={this.props.showStateModal}
                />
              </View>
            </View>

            <View style={[styles.fieldContainer, { paddingTop: '7%' }]}>
              <View style={styles.shortInputContainer}>
                <TouchableOpacity onPress={this.props.showStateModal}>
                  <MaterialTextField
                    editable={false}
                    keyboardType="default"
                    isDark={this.props.isDark}
                    tintColor={this.props.tintColor}
                    autoCorrect={false}
                    fontFamily={
                      this.props.state.length > 0
                        ? Fonts.type.medium
                        : Fonts.type.black
                    }
                    returnKeyType="next"
                    autoCapitalize="none"
                    placeholder="State"
                    borderRadius={5}
                    width="100%"
                    marginLeft={10}
                    height="100%"
                    value={this.props.state}
                    onFocus={this.props.hideStateModal}
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.longInputContainer}>
                <MaterialTextField
                  isDark={this.props.isDark}
                  tintColor={this.props.tintColor}
                  autoCorrect={false}
                  fontFamily={
                    this.props.addressLabel.length > 0
                      ? Fonts.type.medium
                      : Fonts.type.black
                  }
                  value={this.props.addressLabel}
                  keyboardType="default"
                  returnKeyType="next"
                  autoCapitalize="none"
                  placeholder="Label (e.g. Work)"
                  borderRadius={5}
                  marginLeft={10}
                  width="100%"
                  height="100%"
                  onFocus={this.props.hideStateModal}
                  onChangeText={this.props.addressLabelChanged}
                  onSubmitEditing={this.props.saveAddress}
                />
              </View>
            </View>
            {this.renderButton()}
          </View>
          <ModalPicker
            selectedValue={this.props.state}
            onValueChange={this.props.stateChanged}
            onClose={this.props.stateModalClosed}
            showPicker={this.props.stateModalVisible}
            fixtures={Fixtures.getStateAbbreviations()}
          />
          {this.props.isSellerRegistration && (
            <Text style={styles.disclaimerText}>
              We put every seller application through our{' '}
              <Text style={styles.disclaimerTextInner}>
                Multi {'\n'}
                Quality Check
              </Text>{' '}
              process to ensure only the best quality {'\n'}
              is available to our clients.
            </Text>
          )}
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

AddAddressFormView.propTypes = {
  isPaymentCheckout: PropTypes.bool.isRequired,
  isSellerRegistration: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  isDark: PropTypes.bool.isRequired,
  stateModalVisible: PropTypes.bool.isRequired,
  close: PropTypes.func.isRequired,
  saveAddress: PropTypes.func.isRequired,
  stateModalClosed: PropTypes.func.isRequired,
  stateChanged: PropTypes.func.isRequired,
  addressLabelChanged: PropTypes.func.isRequired,
  addressLabel: PropTypes.string.isRequired,
  showStateModal: PropTypes.func.isRequired,
  cityChanged: PropTypes.func.isRequired,
  city: PropTypes.string.isRequired,
  zipChanged: PropTypes.func.isRequired,
  zip: PropTypes.string.isRequired,
  secondaryAddressChanged: PropTypes.func.isRequired,
  secondaryAddress: PropTypes.string.isRequired,
  streetAddressChanged: PropTypes.func.isRequired,
  hideStateModal: PropTypes.func.isRequired,
  streetAddress: PropTypes.string.isRequired,
  tintColor: PropTypes.string.isRequired,
  state: PropTypes.string.isRequired,
  marginTop: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired,
  backArrowIsVisible: PropTypes.bool.isRequired,
};

export default AddAddressFormView;
