import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import ProfileOffersDetailedScreenView from './Views';
import { listHighestOffersByProduct } from '../../redux/Inventory/Offers/actions';

class ProfileOffersDetailedScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      offersForProduct: [],
      listingIDs: [],
      isLoading: true,
    };

    this.fetchOffersForProduct = this.fetchOffersForProduct.bind(this);
  }

  componentDidMount() {
    this.fetchOffersForProduct();
  }

  async fetchOffersForProduct() {
    const { sellerProfileID, productID, size, dispatch } = this.props;
    const offersForProduct = await dispatch(
      listHighestOffersByProduct(sellerProfileID, productID, size),
    );

    this.setState({
      offersForProduct: offersForProduct.results,
      listingIDs: offersForProduct.listing_ids,
      isLoading: false,
    });
  }

  render() {
    return (
      <ProfileOffersDetailedScreenView
        offersForProduct={this.state.offersForProduct}
        listingIDs={this.state.listingIDs}
        isLoading={this.state.isLoading}
      />
    );
  }
}

ProfileOffersDetailedScreen.propTypes = {
  productID: PropTypes.number.isRequired,
  sellerProfileID: PropTypes.number.isRequired,
  size: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  sellerProfileID: state.user.sellerProfile.id,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(ProfileOffersDetailedScreen);
