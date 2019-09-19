import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { View } from 'react-native';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper/index';
import NewProductsListView from './Views';
import NewProductsListItem from '../../ListItems/NewProductsListItem';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import {
  createNewProductsPaginator,
  refreshNewProductsReleases,
} from '../../../../redux/Inventory/Products/actions';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import BlurredCardList from '../BlurredCardList';
import Scaled from '../../../../themes/Scaled';
import FilterManager from '../../../FilterManager';

const keyExtractor = item => `NewProductsList.${item.id}`;

class NewProductsList extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      paginating: false,
      loading: false,
      // filter button logic
      filterButtonIsVisible: true,
    };

    this.paginator = createNewProductsPaginator();
    this.onPressHeader = this.onPressHeader.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.onEndReached = this.onEndReached.bind(this);
    this.refreshData = this.refreshData.bind(this);

    this.onScroll = this.onScroll.bind(this);
    this.prevScrollYPosition = 0;
  }

  componentDidMount() {
    this.refreshData();
  }

  onScroll(event) {
    // filter button show / hide
    const { y: scrollOffsetY } = event.nativeEvent.contentOffset;
    const { filterButtonIsVisible } = this.state;

    if (
      (this.prevScrollYPosition > scrollOffsetY && !filterButtonIsVisible) ||
      scrollOffsetY < 25
    ) {
      this.setState({ filterButtonIsVisible: true });
    } else if (
      this.prevScrollYPosition < scrollOffsetY &&
      filterButtonIsVisible
    ) {
      this.setState({ filterButtonIsVisible: false });
    }

    this.prevScrollYPosition = scrollOffsetY;
    // end filter button show / hide
  }

  async onEndReached() {
    if (this.state.paginating || this.state.loading) return;
    await this.setState({ paginating: true });
    await this.props.dispatch(
      this.paginator.appendNextPage(this.props.newProducts, {
        subcategories: this.props.filters.filteredSubCategories,
        brands: this.props.filters.filteredBrands,
        sizes: this.props.filters.filteredSizes,
        availability: this.props.filters.availability,
        sort_string: this.state.sortString,
        price_floor: this.props.filters.priceFloor,
        price_ceiling: this.props.filters.priceCeiling,
      }),
    );
    this.setState({ paginating: false });
  }

  onPressHeader() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.ShowAllNewProducts,
        passProps: {
          headerText: 'New Products',
          isBestDeals: false,
        },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  async refreshData() {
    const { dispatch } = this.props;
    this.setState({ loading: true });

    try {
      const results = await dispatch(
        this.props.isShowAll
          ? this.paginator.reset({
              subcategories: this.props.filters.filteredSubCategories,
              brands: this.props.filters.filteredBrands,
              sizes: this.props.filters.filteredSizes,
              availability: this.props.filters.availability,
              sort_string: this.state.sortString,
              price_floor: this.props.filters.priceFloor,
              price_ceiling: this.props.filters.priceCeiling,
            })
          : refreshNewProductsReleases(),
      );

      if (results.length > 0) {
        return this.setState({ loading: false });
      }
      return this.setState({ loading: false });
    } catch (err) {
      reportError(err);
      return this.setState({ loading: false });
    }
  }

  renderItem(item) {
    return (
      <NewProductsListItem
        componentId={this.props.componentId}
        item={item.item}
      />
    );
  }

  render() {
    if (!this.props.isShowAll) {
      return (
        <NewProductsListView
          loading={this.state.loading}
          data={this.props.newestProductsReleases.results}
          onPressHeader={this.onPressHeader}
          renderItem={this.renderItem}
          keyExtractor={keyExtractor}
          isShowAll={this.props.isShowAll}
          onEndReached={this.onEndReached}
          marginTop={this.props.marginTop}
          horizontal={this.props.horizontal}
        />
      );
    }

    return (
      <View
        style={{
          height: Scaled.screen.height,
          width: Scaled.screen.width,
        }}
      >
        <BlurredCardList
          data={this.props.newProducts.results}
          cardsIsOffset={false}
          marginTop={Scaled.screen.height * ifIphoneX(0.18, 0.25)}
          keyExtractor="NewProducts"
          paginating={this.state.paginating}
          refreshing={this.state.refreshing}
          loading={this.state.loading}
          onRefresh={this.onRefresh}
          onEndReached={this.onEndReached}
          noResultsText="Nothing is available, please try refreshing."
          componentId={this.props.componentId}
          contentInset={{ bottom: Scaled.screen.height * 0.12 }}
          onScroll={this.onScroll}
        />
        <FilterManager
          applyFilter={this.refreshData}
          brandsIsVisible
          isShowAll
          categoriesIsVisible
          filterButtonIsVisible={this.state.filterButtonIsVisible}
        />
      </View>
    );
  }
}

NewProductsList.propTypes = {
  newProducts: PropTypes.shape({
    count: PropTypes.number,
    results: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        id: PropTypes.number.isRequired,
        photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
        subcategory: PropTypes.shape({
          name: PropTypes.string.isRequired,
        }).isRequired,
      }),
    ),
  }).isRequired,
  horizontal: PropTypes.bool,
  componentId: PropTypes.string,
  dispatch: PropTypes.func.isRequired,
  isShowAll: PropTypes.bool,
  marginTop: PropTypes.number,
  filters: PropTypes.shape({
    filteredSubCategories: PropTypes.string,
    filteredBrands: PropTypes.string,
    priceFloor: PropTypes.string,
    filteredSizes: PropTypes.string,
    priceCeiling: PropTypes.string,
    availability: PropTypes.string,
  }).isRequired,
  newestProductsReleases: PropTypes.shape({
    count: PropTypes.number,
    results: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        id: PropTypes.number.isRequired,
        photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
        subcategory: PropTypes.shape({
          name: PropTypes.string.isRequired,
        }).isRequired,
      }),
    ),
  }).isRequired,
};

NewProductsList.defaultProps = {
  horizontal: true,
  isShowAll: false,
  componentId: '',
  marginTop: 0,
};

const mapStateToProps = state => ({
  newProducts: state.inventory.products.newestProducts.data,
  newestProductsReleases: state.inventory.products.newestProductsReleases.data,
  filters: state.filter.appliedFilters,
});

export default connect(
  mapStateToProps,
  null,
  null,
  { withRef: true },
)(NewProductsList);
