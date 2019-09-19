import React, { PureComponent } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from 'react-native';
import PropTypes from 'prop-types';
import connect from 'react-redux/es/connect/connect';
import ListingsCard from '../../ListItems/ListingsCard/index';
import styles from './styles';
import {
  createCompletedListingsPaginator,
  createMyListingsPaginator,
  createRequiresAttentionListingsPaginator,
} from '../../../../redux/Inventory/Listings/actions';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import NoContent from '../../Views/NoContent';
import Images from '../../../../themes/Images';
import Scaled from '../../../../themes/Scaled';
import ListingsActiveCard from '../../ListItems/ListingsActiveCard';
import { loaderContainerHeight } from '../../../../themes/Styles';
import Colors from '../../../../themes/Colors';
import {
  COMPLETED_STATES,
  LIVE_STATES,
  SOLD_STATES,
} from '../../../../lib/utils/ListingUtils';

const paginatorSelector = listType => {
  switch (listType) {
    case 'myListings':
      return createMyListingsPaginator();
    case 'requiresAttentionListings':
      return createRequiresAttentionListingsPaginator();
    case 'completedListings':
      return createCompletedListingsPaginator();
    default:
      return null;
  }
};

const stateFilterSelector = listType => {
  switch (listType) {
    case 'myListings':
      return LIVE_STATES;
    case 'requiresAttentionListings':
      return SOLD_STATES;
    case 'completedListings':
      return COMPLETED_STATES;
    default:
      return '';
  }
};

class ListingsFlatList extends PureComponent {
  constructor(props) {
    super(props);
    this.state = { isLoading: false, refreshing: false, paginating: false };
    this.paginator = paginatorSelector(props.listingCategory);
    this.renderItem = this.renderItem.bind(this);
    this.refreshSellerListings = this.refreshSellerListings.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.paginateData = this.paginateData.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewListingsScreen');
    this.refreshSellerListings();
  }

  componentDidUpdate(prevProps) {
    if (
      this.props.sortorder !== prevProps.sortorder ||
      this.props.sortstring !== prevProps.sortstring
    ) {
      this.refreshSellerListings();
    }
  }

  async onRefresh() {
    this.setState({ refreshing: true });
    await this.refreshSellerListings();
    this.setState({ refreshing: false });
  }

  async refreshSellerListings() {
    const { dispatch, sellerId, sortorder, sortstring } = this.props;
    this.setState({ isLoading: true });

    try {
      await dispatch(
        this.paginator.reset({
          id: sellerId,
          states: stateFilterSelector(this.props.listingCategory),
          sort_order: sortorder,
          sort_string: sortstring,
        }),
      );
      this.setState({ isLoading: false });
    } catch (err) {
      reportError(err);
      this.setState({ isLoading: false });
    }
  }

  async paginateData() {
    const { dispatch, data, sellerId } = this.props;
    const { paginating, isLoading } = this.state;
    if (data.length < 20 || isLoading || paginating) return;

    await this.setState({ paginating: true });
    try {
      await dispatch(
        this.paginator.appendNextPage(
          { results: this.props.data, priceInfo: this.props.priceInfo },
          {
            id: sellerId,
            states: stateFilterSelector(this.props.listingCategory),
            sort_order: this.props.sortorder,
            sort_string: this.props.sortstring,
          },
        ),
      );
    } catch (err) {
      reportError(err);
    }
    await this.setState({ paginating: false });
  }

  renderItem(item) {
    if (this.props.listingCategory === 'myListings') {
      const productId = item.item.product.id;
      const listingSize = item.item.size;

      const {
        lowest_listing: lowestListing,
        highest_offer: highestOffer,
      } = this.props.priceInfo[productId][listingSize];

      return (
        <ListingsActiveCard
          data={item.item}
          componentId={this.props.componentId}
          lowestListing={lowestListing}
          highestOffer={highestOffer}
        />
      );
    }
    return (
      <ListingsCard data={item.item} componentId={this.props.componentId} />
    );
  }

  render() {
    return (
      <FlatList
        contentContainerStyle={styles.flatListContainer}
        data={this.props.data}
        keyExtractor={this.props.keyExtractor}
        renderItem={this.renderItem}
        onEndReached={this.paginateData}
        ListEmptyComponent={
          <NoContent
            noResultsText="Nothing to see here"
            image={Images.noOrdersIcon}
            marginTop={Scaled.screen.width * 0.19}
            isLarge
            loading={this.state.isLoading}
          />
        }
        refreshControl={
          <RefreshControl
            refreshing={this.state.refreshing}
            onRefresh={this.onRefresh}
            tintColor="black"
          />
        }
        ListFooterComponent={
          <View
            style={[
              styles.loaderContainer,
              {
                height: loaderContainerHeight(false),
              },
            ]}
          >
            <ActivityIndicator
              color={Colors.black}
              animating={this.state.paginating}
            />
          </View>
        }
      />
    );
  }
}

ListingsFlatList.propTypes = {
  keyExtractor: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  listingCategory: PropTypes.string.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      state: PropTypes.string.isRequired,
      size: PropTypes.string.isRequired,
      asking_price: PropTypes.number.isRequired,
      product: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
  ).isRequired,
  priceInfo: PropTypes.objectOf(
    PropTypes.objectOf(
      PropTypes.shape({
        lowest_listing: PropTypes.number.isRequired,
        highest_offer: PropTypes.number.isRequired,
      }),
    ).isRequired,
  ).isRequired,
  sortstring: PropTypes.string.isRequired,
  sortorder: PropTypes.string.isRequired,
};

const mapStateToProps = (state, ownProps) => ({
  sortstring: state.inventory.listings.sellerProfile.sortstring,
  sortorder: state.inventory.listings.sellerProfile.sortorder,
  sellerId: state.user.sellerProfile.id,
  data:
    state.inventory.listings.sellerProfile[ownProps.listingCategory].data
      .results,
  priceInfo:
    state.inventory.listings.sellerProfile[ownProps.listingCategory].data
      .price_info,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(ListingsFlatList);
