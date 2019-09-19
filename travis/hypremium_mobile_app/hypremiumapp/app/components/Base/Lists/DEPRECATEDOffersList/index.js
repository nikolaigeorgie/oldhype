import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import OffersListView from './Views';
import { listOffersForSeller } from '../../../../redux/Inventory/Offers/actions';
import NoNotifications from '../../Views/NoContent';
import SpinningCircleLoader from '../../../Lottie/SpinningCircleLoader';
import styles from './styles';

class OffersList extends Component {
  componentDidMount() {
    this.fetchOffers();
  }

  async fetchOffers() {
    const { dispatch, sellerProfileID } = this.props;
    await dispatch(listOffersForSeller(sellerProfileID));
  }

  renderView() {
    const { offers, loaded } = this.props;
    if (!loaded) {
      return (
        <View style={styles.loaderContainer}>
          <SpinningCircleLoader isDark />
        </View>
      );
    } else if (offers.length === 0) {
      return <NoNotifications noResultsText="No Available Offers" />;
    }

    return <OffersListView data={this.props.offers} />;
  }

  render() {
    return this.renderView();
  }
}

OffersList.propTypes = {
  offers: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      product_id: PropTypes.number.isRequired,
    }).isRequired,
  ).isRequired,
  loaded: PropTypes.bool.isRequired,
};

const mapStateToProps = state => ({
  sellerProfileID: state.user.sellerProfile.id,
  offers: state.inventory.offers.sellerOffers.data.results,
  loaded: state.inventory.offers.sellerOffers.loaded,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(OffersList);
