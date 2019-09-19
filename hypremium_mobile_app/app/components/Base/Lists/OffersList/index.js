import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import OffersListView from './Views';
import OffersListItem from '../../ListItems/OffersReceivedListItem';
import { createListOffersForSellerPaginator } from '../../../../redux/Inventory/Offers/actions';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';

const keyExtractor = item => `OffersList.${item.id}`;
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
    this.renderItem = this.renderItem.bind(this);
  }

  componentDidMount() {
    setTimeout(this.fetchOffers, CALLBACK_FOR_NAVIGATION);
  }

  async onRefresh() {
    this.setState({ refreshing: true });
    await this.fetchOffers();
    this.setState({ refreshing: false });
  }

  async paginateData() {
    if (this.state.isLoadingData) return;
    this.setState({ isLoadingData: true });
    const { dispatch, uuid, offers } = this.props;
    if (offers.length < 20) return;
    try {
      await dispatch(paginator.appendNextPage(offers, { id: uuid }));
    } catch (err) {
      reportError(err);
    }
    this.setState({ isLoadingData: false });
  }

  async fetchOffers() {
    this.setState({ isLoadingData: true });
    const { dispatch, uuid } = this.props;
    await dispatch(paginator.reset({ id: uuid }));
    this.setState({ isLoadingData: false });
  }

  renderItem(item) {
    return (
      <OffersListItem componentId={this.props.componentId} item={item.item} />
    );
  }

  render() {
    return (
      <OffersListView
        data={this.props.offers}
        renderItem={this.renderItem}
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
  uuid: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
};

OffersList.defaultProps = {
  offers: [],
};

const mapStateToProps = state => ({
  offers: state.inventory.offers.sellerOffers.data.results,
  uuid: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(OffersList);
