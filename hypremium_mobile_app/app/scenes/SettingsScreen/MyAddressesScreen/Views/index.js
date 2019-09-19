import React, { Component } from 'react';
import { ScrollView, View } from 'react-native';
import PropTypes from 'prop-types';
import SettingsNavBar from '../../../../components/Base/NavBars/SettingsNavBar';
import BottomPanel from '../../../../components/Base/Modals/BottomPanel';
import AddressFlow from '../../../../components/AddressFlow';
import { Scaled } from '../../../../themes';
import styles from './styles';
import AddressList from '../../../../components/Base/Lists/AddressList';
import AddAddressForm from '../../../../components/AddressFlow/AddAddressForm/';

const ADDRESS_PADDING = Scaled.screen.width * 0.08;

class MyAddressesScreenView extends Component {
  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="Address"
          componentId={this.props.componentId}
        />
        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.scrollContentContainer}
          contentInsetAdjustmentBehavior="never"
          scrollEnabled={false}
        >
          <AddressList
            isDark={false}
            listHeaderTop={Scaled.settingsNavBarHeight.height}
            toggleSearchAddress={this.props.toggleAddAddressModal}
            editAddress={this.props.toggleEditAddressModal}
            addedAddress={this.props.toggleEditAddressModal}
          />
        </ScrollView>
        <BottomPanel
          modalVisibility={this.props.addAddressModalVisibility}
          modalHeight="85%"
          closeModal={this.props.toggleAddAddressModal}
        >
          <AddressFlow
            addressListHidden
            addedAddress={this.props.toggleAddAddressModal}
            currentIndex={1}
            marginTop={ADDRESS_PADDING}
            backArrowIsVisible
          />
        </BottomPanel>
        <BottomPanel
          modalVisibility={this.props.editAddressModalVisibility}
          modalHeight="85%"
          closeModal={this.props.toggleEditAddressModal}
        >
          <AddAddressForm
            editingAddress
            shippingAddressData={this.props.shippingAddressData}
            close={this.props.toggleEditAddressModal}
          />
        </BottomPanel>
      </View>
    );
  }
}

MyAddressesScreenView.propTypes = {
  toggleAddAddressModal: PropTypes.func.isRequired,
  addAddressModalVisibility: PropTypes.bool.isRequired,
  toggleEditAddressModal: PropTypes.func.isRequired,
  editAddressModalVisibility: PropTypes.bool.isRequired,
  shippingAddressData: PropTypes.shape({
    streetAddress: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    zip: PropTypes.string,
    apartmentNumber: PropTypes.string,
    id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default MyAddressesScreenView;
