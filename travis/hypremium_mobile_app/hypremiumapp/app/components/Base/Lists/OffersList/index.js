import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import OfferListView from './Views';
import OfferListItem from '../../ListItems/OffersListItem';
import { createListOffersForSellerPaginator } from '../../../../redux/Inventory/Offers/actions';
import { reportError } from '../../../../redux/Errors/actions';

const keyExtractor = item => `OffersList.${item.id}`;
const renderItem = item => <OfferListItem item={item.item} />;
const paginator = createListOffersForSellerPaginator();
const CALLBACK_FOR_NAVIGATION = 500;

class OffersList extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      isLoadingData: true,
      refreshing: false,
    };
    this.fetchOffers = this.fetchOffers.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.paginateData = this.paginateData.bind(this);
  }

  componentDidMount() {
    setTimeout(this.fetchOffers, CALLBACK_FOR_NAVIGATION);
  }

  async fetchOffers() {
    this.setState({ isLoadingData: true });
    const { dispatch, sellerProfileID } = this.props;
    await dispatch(paginator.reset({ id: sellerProfileID }));
    this.setState({ isLoadingData: false });
  }

  async paginateData() {
    if (this.state.isLoadingData) return;
    this.setState({ isLoadingData: true });
    const { dispatch, sellerProfileID, offers } = this.props;
    if (offers.length < 20) return;
    try {
      await dispatch(paginator.appendNextPage(offers, { id: sellerProfileID }));
    } catch (err) {
      await dispatch(reportError(err.message));
    }
    this.setState({ isLoadingData: false });
  }

  async onRefresh() {
    this.setState({ refreshing: true });
    await this.fetchOffers();
    this.setState({ refreshing: false });
  }

  render() {
    return (
      <OfferListView
        data={this.props.offers}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        refreshing={this.state.refreshing}
        onRefresh={this.onRefresh}
        noResultsText="No offers received"
        onEndReached={this.paginateData}
        isLoadingData={this.state.isLoadingData}
      />
    );
  }
}

OffersList.propTypes = {
  offers: PropTypes.arrayOf(
    PropTypes.shape({
      accepted: PropTypes.bool.isRequired,
      charge_amount: PropTypes.number.isRequired,
      id: PropTypes.number.isRequired,
    }).isRequired,
  ),
};

OffersList.defaultProps = {
  isBuyerOffers: false,
  offers: [],
};

const mapStateToProps = state => ({
  offers: state.inventory.offers.sellerOffers.data.results,
  sellerProfileID: state.user.sellerProfile.id,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(OffersList);
