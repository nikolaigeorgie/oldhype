import React, { Component } from 'react';
import { ScrollView, View } from 'react-native';
import PropTypes from 'prop-types';
import SettingsNavBar from '../../../../components/Base/NavBars/SettingsNavBar';
import SettingsListHeaderTouchable from '../../../../components/Base/ListItems/SettingsListHeaderTouchable';
import BottomPanel from '../../../../components/Base/Modals/BottomPanel';
import AddressFlow from '../../../../components/AddressFlow';
import { Scaled } from '../../../../themes';
import styles from './styles';
import AddressList from '../../../../components/Base/Lists/AddressList';
import AddAddressForm from '../../../../components/AddressFlow/AddAddressForm/';

class MyAddressesScreenView extends Component {
  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar headerText="Address" />
        <ScrollView style={styles.scrollContainer}>
          <SettingsListHeaderTouchable
            item={{ title: 'Add New Address' }}
            marginTop={Scaled.settingsNavBarHeight.height} // If this margin changes, ensure to change SettingsNavBar height
            onPress={this.props.toggleAddCardModal}
          />
          <AddressList
            isDark={false}
            scrollEnabled={false}
            hideFooter
            editAddress={this.props.toggleEditAddressModal}
          />
        </ScrollView>
        <BottomPanel
          modalVisibility={this.props.addCardModalVisibility}
          modalHeight="85%"
          closeModal={this.props.toggleAddCardModal}
        >
          <AddressFlow
            addressListHidden
            addedAddress={this.props.toggleAddCardModal}
            currentIndex={1}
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
  toggleAddCardModal: PropTypes.func.isRequired,
  addCardModalVisibility: PropTypes.bool.isRequired,
  toggleEditAddressModal: PropTypes.func.isRequired,
  editAddressModalVisibility: PropTypes.bool.isRequired,
  shippingAddressData: PropTypes.shape({
    streetAddress: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    zip: PropTypes.string,
    apartmentNumber: PropTypes.string,
    id: PropTypes.string,
  }).isRequired,
};

export default MyAddressesScreenView;
