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
      isLoading: false,
    };

    this.fetchOffersForProduct = this.fetchOffersForProduct.bind(this);
  }

  componentDidMount() {
    this.fetchOffersForProduct();
  }

  async fetchOffersForProduct() {
    this.setState({ isLoading: true });
    const { uuid, productID, size, dispatch } = this.props;
    const offersForProduct = await dispatch(
      listHighestOffersByProduct(uuid, productID, size),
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
        componentId={this.props.componentId}
        refreshOffersForProduct={this.fetchOffersForProduct}
      />
    );
  }
}

ProfileOffersDetailedScreen.propTypes = {
  productID: PropTypes.number.isRequired,
  uuid: PropTypes.string.isRequired,
  size: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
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
)(ProfileOffersDetailedScreen);
