import React, { PureComponent } from 'react';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import { View, Animated } from 'react-native';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import {
  animateSearchScroll,
  animateSearchFeed,
} from '../../redux/Styles/actions';
import SearchScreenHOC from '../SearchScreenHOC';
import StaticListHeader from '../../components/StaticListHeader';
import BlurredCardList from '../../components/Base/Lists/BlurredCardList';
import SortingModal from '../../components/Base/Modals/SortingModal';
import { reportError } from '../../lib/utils/ErrorHandling/ErrorHandling';
import { createCuratedProductsPaginator } from '../../redux/Inventory/Products/actions';
import { trackScreenView } from '../../lib/GoogleAnalytics';
import { Scaled } from '../../themes';
import CategoriesHorizontalList from '../../components/Base/Lists/CategoriesHorizontalList';
import styles from './styles';
import Routes from '../../navigation/NavigationRouter/RouteActions/Routes';
import {
  filterAvailabilityReturn,
  PRICE_MAX_CEILING,
  PRICE_MIN_FLOOR,
  safeFilterReturn,
} from '../../lib/utils/FilterUtils';
import noInternetHoc from '../../components/NoInternetHOC';

const HEADER_SCROLL_DISTANCE = 30;
const SCROLL_TO_TOP_SPEED = -300;

const { width } = Scaled.screen;

const HEADER_TOP_MIN = ifIphoneX(width * 0.02) || width * 0.03;
const HEADER_TOP_MAX = ifIphoneX(-width * 0.23) || -width * 0.15;

const SEARCH_BAR_TOP_MIN = ifIphoneX(width * 0.32) || width * 0.23;
const SEARCH_BAR_TOP_MAX = ifIphoneX(130) || width * 0.25;

const LOGO_TOP_MIN = 0;
const LOGO_TOP_MAX = ifIphoneX(width * -0.3) || width * -0.2;

const MIN_INPUT = 0;
const MAX_INPUT = width * 0.07;
const MAX_OUTPUT = width * 0.145;
const MIN_OUTPUT = -Scaled.screen.height * 0.09;

const STATIC_SORT_HEADER_TOP_MIN = 0;
const STATIC_SORT_HEADER_TOP_MAX = width * 0.4;

const NO_CONTENT_MARGIN_TOP = width / 3;

class SearchScreen extends PureComponent {
  constructor(props) {
    super(props);

    const { brandIds } = props.user.data;
    const filteredBrands = brandIds ? brandIds.join('+') : '';

    this.state = {
      sortingModalVisible: false,
      isDown: true,
      refreshing: false,
      filteredSizes: '',
      filteredBrands,
      filteredSubCategories: '',
      priceFloor: PRICE_MIN_FLOOR,
      priceCeiling: PRICE_MAX_CEILING,
      sortString: '',
      paginating: false,
      curatedPaginator: createCuratedProductsPaginator(),
    };
    this.scrollY = new Animated.Value(0);
    this.headerTop = new Animated.Value(HEADER_TOP_MIN);
    this.searchBarTop = new Animated.Value(SEARCH_BAR_TOP_MIN);
    this.logoTop = new Animated.Value(LOGO_TOP_MIN);

    this.scrollAnim = new Animated.Value(0);
    this.toggleSortingModal = this.toggleSortingModal.bind(this);
    this.onEndReached = this.onEndReached.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.applyFilters = this.applyFilters.bind(this);
    this.toggleSortingModalVisibility = this.toggleSortingModalVisibility.bind(
      this,
    );
    this.submitSearch = this.submitSearch.bind(this);
    this.onScroll = this.onScroll.bind(this);
    this.refreshData = this.refreshData.bind(this);
  }

  componentDidMount() {
    trackScreenView('searchScreen');
    if (this.props.curatedProducts.length > 0) return;
    this.refreshData();
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.isSearchScrolledToTop === true) {
      this.props.dispatch(animateSearchScroll(false));
    }
  }

  async onRefresh() {
    if (this.state.refreshing) return;
    this.setState({ refreshing: true });
    await this.refreshData();
    this.setState({ refreshing: false });
  }

  onScroll(e) {
    if (this.state.loading) return;
    const tempScroll = e.nativeEvent.contentOffset.y;
    const diff = tempScroll - this.scrollAnim;

    if (diff > 0 && Math.abs(diff) > 0) {
      if (this.state.isDown === true) {
        if (tempScroll < 120) {
          return;
        }

        this.setState({ isDown: false });
        this.props.dispatch(animateSearchFeed(SCROLL_TO_TOP_SPEED));
        this.animateFeed(SEARCH_BAR_TOP_MAX, HEADER_TOP_MAX, LOGO_TOP_MAX);
      }
    } else if (Math.abs(diff) > 0) {
      if (this.state.isDown === false) {
        this.setState({ isDown: true });
        this.props.dispatch(animateSearchFeed(0));
        this.animateFeed(SEARCH_BAR_TOP_MIN, HEADER_TOP_MIN, LOGO_TOP_MIN);
      }
    }

    this.scrollAnim = tempScroll;
  }

  async onEndReached() {
    const { dispatch, curatedProducts } = this.props;
    const { curatedPaginator, sortString, paginating, loading } = this.state;

    if (loading || paginating || curatedProducts.length < 20) return;
    const priceFloor =
      this.state.priceFloor === PRICE_MIN_FLOOR ? '' : this.state.priceFloor;
    const priceCeiling =
      this.state.priceCeiling === PRICE_MAX_CEILING
        ? ''
        : this.state.priceCeiling;

    const availability = filterAvailabilityReturn(
      priceFloor,
      priceCeiling,
      this.state.filteredSizes,
    );

    await this.setState({ paginating: true });
    try {
      await dispatch(
        curatedPaginator.appendNextPage(curatedProducts, {
          subcategories: this.state.filteredSubCategories,
          price_floor: priceFloor,
          price_ceiling: priceCeiling,
          brands: this.state.filteredBrands,
          sizes: this.state.filteredSizes,
          availability,
          sort_string: sortString,
        }),
      );
    } catch (err) {
      reportError(err);
    }
    this.setState({ paginating: false });
  }

  animateFeed(searchBarTop, headerTop, logoTop) {
    Animated.parallel([
      Animated.timing(this.searchBarTop, {
        toValue: searchBarTop,
      }),
      Animated.timing(this.headerTop, {
        toValue: headerTop,
      }),
      Animated.timing(this.logoTop, {
        toValue: logoTop,
      }),
    ]).start();
  }

  async refreshData() {
    const { dispatch } = this.props;
    const { curatedPaginator, sortString } = this.state;
    this.setState({ loading: true });
    const priceFloor =
      this.state.priceFloor === PRICE_MIN_FLOOR ? '' : this.state.priceFloor;
    const priceCeiling =
      this.state.priceCeiling === PRICE_MAX_CEILING
        ? ''
        : this.state.priceCeiling;

    const availability = filterAvailabilityReturn(
      priceFloor,
      priceCeiling,
      this.state.filteredSizes,
    );

    try {
      const results = await dispatch(
        curatedPaginator.reset({
          subcategories: this.state.filteredSubCategories,
          brands: this.state.filteredBrands,
          sizes: this.state.filteredSizes,
          availability,
          sort_string: sortString,
          price_floor: priceFloor,
          price_ceiling: priceCeiling,
        }),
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

  toggleSortingModal(index) {
    this.setState({ sortingModalVisible: false });
    if (index === 0) {
      this.setState({ sortString: 'popular' }, () => this.refreshData());
    } else if (index === 1) {
      this.setState({ sortString: 'new' }, () => this.refreshData());
    } else if (index === 2) {
      this.setState({ sortString: 'lowest_price' }, () => this.refreshData());
    } else if (index === 3) {
      this.setState({ sortString: 'highest_price' }, () => this.refreshData());
    }
  }

  toggleSortingModalVisibility() {
    this.setState({ sortingModalVisible: true });
  }

  submitSearch(searchQuery) {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.SearchResultsScreen,
        passProps: { searchQuery },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  applyFilters(filters) {
    this.setState(
      {
        loading: true,
        filteredSubCategories: safeFilterReturn('category', filters),
        filteredBrands: safeFilterReturn('brand', filters),
        filteredSizes: safeFilterReturn('size', filters),
        priceFloor: safeFilterReturn('price', filters, 'min'),
        priceCeiling: safeFilterReturn('price', filters, 'max'),
      },
      this.refreshData,
    );
  }

  animateView() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      {
        listener: event => this.onScroll(event),
      },
    );
  }

  render() {
    const staticHeaderOpacity = this.scrollY.interpolate({
      inputRange: [0, HEADER_SCROLL_DISTANCE],
      outputRange: [1, 0],
      extrapolate: 'clamp',
    });

    const listTopOffset = this.scrollY.interpolate({
      inputRange: [MIN_INPUT, MAX_INPUT],
      outputRange: [MAX_OUTPUT, MIN_OUTPUT],
      extrapolate: 'clamp',
    });

    const staticHeaderTopOffset = this.scrollY.interpolate({
      inputRange: [MIN_INPUT, MAX_INPUT],
      outputRange: [STATIC_SORT_HEADER_TOP_MAX, STATIC_SORT_HEADER_TOP_MIN],
      extrapolate: 'clamp',
    });

    return (
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.headerContainer,
            { top: staticHeaderTopOffset, opacity: staticHeaderOpacity },
          ]}
        >
          <CategoriesHorizontalList isV2 componentId={this.props.componentId} />
          <StaticListHeader
            headerText="Curated for you"
            filterText="Sort"
            animatedOpacity={staticHeaderOpacity}
            onPress={this.toggleSortingModalVisibility}
          />
        </Animated.View>
        <View style={[{ height: Scaled.screen.height * 0.12 }]} />
        <BlurredCardList
          isSearchScreen
          topOffset={listTopOffset}
          componentId={this.props.componentId}
          onScroll={this.animateView()}
          data={this.props.curatedProducts}
          loading={this.state.loading}
          keyExtractor="SearchScreenFeed"
          onEndReached={this.onEndReached}
          noContentMarginTop={NO_CONTENT_MARGIN_TOP}
          onRefresh={this.onRefresh}
          paginating={this.state.paginating}
          refreshing={this.state.refreshing}
          noResultsText="No products found. Please try refreshing."
        />
        <SortingModal
          modalVisibility={this.state.sortingModalVisible}
          closeModal={this.toggleSortingModal}
        />
      </View>
    );
  }
}

SearchScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  curatedProducts: PropTypes.arrayOf(
    PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    }),
  ).isRequired,
  isSearchScrolledToTop: PropTypes.bool.isRequired,
  user: PropTypes.shape({
    data: PropTypes.shape({
      pantSize: PropTypes.string.isRequired,
      shoeSize: PropTypes.string.isRequired,
      clothingSize: PropTypes.string.isRequired,
      brandIds: PropTypes.arrayOf(PropTypes.number.isRequired).isRequired,
    }).isRequired,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  isConnected: state.network.isConnected,
  curatedProducts: state.inventory.products.curated.data,
  isSearchScrolledToTop: state.styles.isSearchScrolledToTop,
  brands: state.inventory.brands.data.results,
  categories: state.inventory.categories.data.results,
  user: state.user,
  currentTabBarItem: state.styles.currentTabBarItem,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

const wrappedSearchScreen = SearchScreenHOC(SearchScreen, {
  isSearchScreen: true,
  title: 'Explore',
});
const InterNetHOCSearchScreen = noInternetHoc(wrappedSearchScreen);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(InterNetHOCSearchScreen);
