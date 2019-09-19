import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Keyboard, View } from 'react-native';
import { connect } from 'react-redux';
import AddressList from '../Base/Lists/AddressList';
import SearchAddress from './SearchAddress';
import AddAddressForm from './AddAddressForm';
import styles from './styles';
import HorizontalPagingView from '../Base/Lists/HorizontalPagingView';

const SELECT_ADDRESS_ANIMATION_DELAY = 500;

class AddressFlow extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      searchAddressVisible: false,
      addressFormVisible: false,
      loading: false,
      shippingAddressData: {
        addressLabel: '',
        streetAddress: '',
        secondaryAddress: '',
        city: '',
        state: '',
        zip: '',
        addressee: '',
        id: '',
      },
      currentIndex: 0,
      editingAddress: false,
    };

    this.updateIndex = this.updateIndex.bind(this);
    this.editAddress = this.editAddress.bind(this);
    this.animateToAddressForm = this.animateToAddressForm.bind(this);
    this.animateBackToSearch = this.animateBackToSearch.bind(this);
    this.toggleSearchAddress = this.toggleSearchAddress.bind(this);
    this.animateBack = this.animateBack.bind(this);
    this.animateBackToAddressList = this.animateBackToAddressList.bind(this);
    this.registerPagingViewRef = this.registerPagingViewRef.bind(this);
  }

  getState() {
    return this.state.searchAddressVisible;
  }

  editAddress(address) {
    const shippingAddressData = {
      addressLabel: '',
      streetAddress: address.street_address,
      secondaryAddress: address.secondary_address,
      city: address.city,
      state: address.state,
      zip: `${address.zip}`,
      addressee: address.addressee,
      id: address.id,
    };
    this.setState({ editingAddress: true, shippingAddressData });
    this.horizontalPagingView.scrollToEnd();
  }

  async toggleSearchAddress() {
    if (this.state.searchAddressVisible) return;
    await this.setState({ searchAddressVisible: true });
    Keyboard.dismiss();
    this.horizontalPagingView.scrollToNext();

    this.props.toggleSearchVisibility();
  }

  async animateToAddressForm(results) {
    if (this.state.addressFormVisible) return;
    const streetAddress = results.googleStreetNumber
      ? `${results.googleStreetNumber}, ${results.googleRoute}`
      : '';
    const shippingAddressData = {
      addressLabel: '',
      streetAddress,
      secondaryAddress: '',
      city: results.googleCity || '',
      state: results.googleState || '',
      zip: results.googleZip || '',
      addressee: '',
    };

    await this.setState({
      searchAddressVisible: false,
      addressFormVisible: true,
      shippingAddressData,
    });

    Keyboard.dismiss();
    this.horizontalPagingView.scrollToNext();
    this.props.toggleSearchVisibility();
  }

  async animateBackToSearch() {
    if (this.state.searchAddressVisible && !this.state.addressFormVisible)
      return;
    await this.setState({
      searchAddressVisible: true,
      addressFormVisible: false,
    });
    Keyboard.dismiss();
    this.horizontalPagingView.scrollToPrev();
    this.props.toggleSearchVisibility();
  }

  async animateBackToAddressList(updatedAddress) {
    if (!this.state.searchAddressVisible && !this.state.addressFormVisible)
      return;
    await this.setState({
      searchAddressVisible: false,
      addressFormVisible: false,
    });
    Keyboard.dismiss();
    if (updatedAddress && updatedAddress.id === undefined) {
      return this.horizontalPagingView.resetPosition();
    }
    return setTimeout(() => {
      if (updatedAddress) {
        this.props.addedAddress(updatedAddress);
      }
      this.props.toggleSearchVisibility();
    }, SELECT_ADDRESS_ANIMATION_DELAY);
  }

  animateViews(backAction) {
    if (this.state.addressFormVisible) {
      this.animateBackToSearch();
    } else if (this.state.searchAddressVisible) {
      if (!this.state.searchAddressVisible && !this.state.addressFormVisible)
        return;
      this.setState({ searchAddressVisible: false, addressFormVisible: false });
      Keyboard.dismiss();
      this.horizontalPagingView.resetPosition();
    } else {
      backAction();
    }
  }

  updateIndex(currentIndex) {
    this.setState({ currentIndex });
  }

  animateBack(updatedAddress) {
    if (this.state.editingAddress || updatedAddress) {
      this.animateBackToAddressList(updatedAddress);
      this.setState({ editingAddress: false });
    } else {
      this.animateBackToSearch();
    }
  }

  registerPagingViewRef(ref) {
    this.horizontalPagingView = ref;
  }

  render() {
    return (
      <View style={styles.container}>
        <HorizontalPagingView
          ref={this.registerPagingViewRef}
          updateIndex={this.updateIndex}
        >
          {!this.props.addressListHidden && (
            <AddressList
              toggleSearchAddress={this.toggleSearchAddress}
              addedAddress={this.props.addedAddress}
              isSellerRegistration={this.props.isSellerRegistration}
              isDark={this.props.isDark}
              loading={this.state.loading}
              sellerRegistrationLoading={this.props.sellerRegistrationLoading}
              marginTop={this.props.marginTop}
              editAddress={this.editAddress}
              index={0}
              currentIndex={this.state.currentIndex}
            />
          )}
          <SearchAddress
            addressListHidden={this.props.addressListHidden}
            index={this.props.addressListHidden ? 0 : 1}
            currentIndex={this.state.currentIndex}
            isPaymentCheckout={this.props.isPaymentCheckout}
            isSellerRegistration={this.props.isSellerRegistration}
            isDark={this.props.isDark}
            animateBackToAddressList={this.animateBackToAddressList}
            animateToAddressForm={this.animateToAddressForm}
            sellerRegistrationLoading={this.props.sellerRegistrationLoading}
            marginTop={this.props.marginTop}
            searchMarginTop={this.props.searchMarginTop}
          />
          <AddAddressForm
            shippingAddressData={this.state.shippingAddressData}
            isPaymentCheckout={this.props.isPaymentCheckout}
            close={this.animateBack}
            isSellerRegistration={this.props.isSellerRegistration}
            isDark={this.props.isDark}
            backArrowIsVisible={this.props.backArrowIsVisible}
            addedAddress={this.props.addedAddress}
            sellerRegistrationLoading={this.props.sellerRegistrationLoading}
            marginTop={this.props.marginTop}
            editingAddress={this.state.editingAddress}
            index={this.props.addressListHidden ? 1 : 2}
            currentIndex={this.state.currentIndex}
            addressListHidden={this.props.addressListHidden}
          />
        </HorizontalPagingView>
      </View>
    );
  }
}

AddressFlow.propTypes = {
  addedAddress: PropTypes.func,
  isPaymentCheckout: PropTypes.bool,
  isSellerRegistration: PropTypes.bool,
  isDark: PropTypes.bool,
  sellerRegistrationLoading: PropTypes.bool,
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  toggleSearchVisibility: PropTypes.func,
  addressListHidden: PropTypes.bool,
  searchMarginTop: PropTypes.number,
  backArrowIsVisible: PropTypes.bool,
};

AddressFlow.defaultProps = {
  isPaymentCheckout: false,
  isSellerRegistration: false,
  isDark: false,
  sellerRegistrationLoading: false,
  marginTop: 0,
  addedAddress: () => {},
  toggleSearchVisibility: () => {},
  addressListHidden: false,
  searchMarginTop: 0,
  backArrowIsVisible: false,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
  null,
  {
    withRef: true,
  },
)(AddressFlow);
