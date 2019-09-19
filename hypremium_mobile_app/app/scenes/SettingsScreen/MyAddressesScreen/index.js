import React, { Component } from 'react';
import PropTypes from 'prop-types';
import MyAddressesScreenView from './Views';

class MyAddressesScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      addAddressModalVisibility: false,
      editAddressModalVisibility: false,
      shippingAddressData: {
        addressee: '',
        city: '',
        secondary_address: '',
        street_address: '',
        zip: '',
        label: '',
        state: '',
        id: '',
      },
    };

    this.toggleAddAddressModal = this.toggleAddAddressModal.bind(this);
    this.toggleEditAddressModal = this.toggleEditAddressModal.bind(this);
  }

  toggleEditAddressModal(addressInfo) {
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

  toggleAddAddressModal() {
    this.setState({
      addAddressModalVisibility: !this.state.addAddressModalVisibility,
    });
  }

  render() {
    return (
      <MyAddressesScreenView
        toggleAddAddressModal={this.toggleAddAddressModal}
        toggleEditAddressModal={this.toggleEditAddressModal}
        addAddressModalVisibility={this.state.addAddressModalVisibility}
        editAddressModalVisibility={this.state.editAddressModalVisibility}
        shippingAddressData={this.state.shippingAddressData}
        componentId={this.props.componentId}
      />
    );
  }
}

MyAddressesScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default MyAddressesScreen;
