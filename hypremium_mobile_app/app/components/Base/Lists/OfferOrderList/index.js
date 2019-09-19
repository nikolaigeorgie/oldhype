import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import OfferListView from './Views';
import { createBuyerOffersPaginator } from '../../../../redux/Inventory/Offers/actions';
import OfferOrderItem from '../../ListItems/OfferOrderItem';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import { Scaled } from '../../../../themes';
import { createOrdersPaginator } from '../../../../redux/Shipping/Orders/actions';
import OffersSentListItem from '../../ListItems/OffersSentListItem';

const CALLBACK_FOR_NAVIGATION = 500;

const { width } = Scaled.screen;
const ORDERS_CONTENT_INSET = ifIphoneX(width * 0.13) || width * 0.3;
const OFFERS_CONTENT_INSET = ifIphoneX(width * 0.5) || width * 0.45;

class OfferOrderList extends PureComponent {
  constructor(props) {
    super(props);

    const paginator = props.isOffer
      ? createBuyerOffersPaginator()
      : createOrdersPaginator();

    this.state = {
      isLoadingData: true,
      refreshing: false,
      paginator,
    };
    this.renderItem = this.renderItem.bind(this);
    this.paginateData = this.paginateData.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.resetData = this.resetData.bind(this);
  }

  componentDidMount() {
    setTimeout(this.resetData, CALLBACK_FOR_NAVIGATION);
  }

  async paginateData() {
    const { dispatch, uuid, isOffer, buyerOffers, orders } = this.props;
    const data = isOffer ? buyerOffers : orders;
    if (data.length < 20) return;
    const { paginator } = this.state;
    const body = isOffer
      ? { id: uuid }
      : { id: uuid, states: this.props.states };
    try {
      await dispatch(paginator.appendNextPage(data, body));
    } catch (err) {
      reportError(err);
    }
  }

  renderItem(item) {
    if (this.props.isOffer) {
      return (
        <OffersSentListItem
          data={item.item}
          lowestListing={1} // TODO replace with lowestListing for product size combo
          highestOffer={10} // TODO replace with lowestListing for product size combo
        />
      );
    }
    return (
      <OfferOrderItem
        componentId={this.props.componentId}
        isOffer={this.props.isOffer}
        item={item.item}
      />
    );
  }

  async onRefresh() {
    this.setState({ refreshing: true });
    await this.resetData();
    this.setState({ refreshing: false });
  }

  async resetData() {
    this.setState({ isLoadingData: true });
    const { dispatch, isOffer, uuid } = this.props;
    const { paginator } = this.state;
    const body = isOffer
      ? { id: uuid }
      : { id: uuid, states: this.props.states };
    await dispatch(paginator.reset(body));
    this.setState({ isLoadingData: false });
  }

  noResultsText() {
    if (this.props.isOffer) {
      return 'No offers sent';
    }
    return 'No Orders';
  }

  renderContentInset() {
    if (this.props.isOffer) {
      return { bottom: OFFERS_CONTENT_INSET };
    }
    return { bottom: ORDERS_CONTENT_INSET };
  }

  render() {
    const { orders, buyerOffers } = this.props;
    const data = this.props.isOffer ? buyerOffers : orders;

    return (
      <OfferListView
        data={data}
        marginTop={this.props.marginTop}
        paddingTop={this.props.paddingTop}
        onScroll={this.props.onScroll}
        renderItem={this.renderItem}
        keyExtractor={this.props.keyExtractor}
        refreshing={this.state.refreshing}
        onRefresh={this.onRefresh}
        noResultsText={this.noResultsText()}
        isLoadingData={this.state.isLoadingData}
        noContentTopMargin={this.props.noContentTopMargin}
        onEndReached={this.paginateData}
        contentInset={this.renderContentInset()}
      />
    );
  }
}

OfferOrderList.propTypes = {
  buyerOffers: PropTypes.arrayOf(
    PropTypes.shape({
      charge_amount: PropTypes.number.isRequired,
      id: PropTypes.number.isRequired,
    }).isRequired,
  ),
  orders: PropTypes.arrayOf(
    PropTypes.shape({
      charge_amount: PropTypes.number.isRequired,
      id: PropTypes.number.isRequired,
    }).isRequired,
  ),
  isOffer: PropTypes.bool,
  states: PropTypes.string,
  onScroll: PropTypes.func,
  paddingTop: PropTypes.number,
  componentId: PropTypes.string.isRequired,
  noContentTopMargin: PropTypes.number.isRequired,
  keyExtractor: PropTypes.func.isRequired,
};

OfferOrderList.defaultProps = {
  isOffer: false,
  states: '',
  onScroll: () => {},
  paddingTop: 0,
  buyerOffers: [],
  orders: [],
};

const mapStateToProps = state => ({
  buyerOffers: state.inventory.offers.buyerOffers.data.results,
  uuid: state.user.data.uuid,
  orders: state.shipping.orders.data.results,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
  null,
  { withRef: true },
)(OfferOrderList);
