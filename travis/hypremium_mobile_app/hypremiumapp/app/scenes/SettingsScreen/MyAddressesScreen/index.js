import React, { Component } from 'react';
import MyAddressesScreenView from './Views';

class MyAddressesScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      addCardModalVisibility: false,
      editAddressModalVisibility: false,
    };

    this.toggleAddCardModal = this.toggleAddCardModal.bind(this);
    this.toggleEditCardModal = this.toggleEditCardModal.bind(this);
  }

  toggleEditCardModal(addressInfo) {
    const {
      addressee,
      city,
      secondary_address: secondaryAddress,
      street_address: streetAddress,
      zip,
      label: addressLabel,
      state,
      id,
    } = addressInfo;

    const shippingAddressData = {
      addressee,
      streetAddress,
      secondaryAddress,
      city,
      zip,
      state,
      addressLabel,
      id,
    };

    this.setState({
      editAddressModalVisibility: !this.state.editAddressModalVisibility,
      shippingAddressData,
    });
  }

  toggleAddCardModal() {
    this.setState({
      addCardModalVisibility: !this.state.addCardModalVisibility,
    });
  }

  render() {
    return (
      <MyAddressesScreenView
        toggleAddCardModal={this.toggleAddCardModal}
        toggleEditAddressModal={this.toggleEditCardModal}
        addCardModalVisibility={this.state.addCardModalVisibility}
        editAddressModalVisibility={this.state.editAddressModalVisibility}
        shippingAddressData={this.state.shippingAddressData}
      />
    );
  }
}

MyAddressesScreen.propTypes = {};

export default MyAddressesScreen;
