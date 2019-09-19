import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Animated } from 'react-native';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Actions as NavigationActions } from 'react-native-router-flux';
import SearchBar from '../../components/Base/TextInputs/SearchBar';
import {
  animateSearchScroll,
  animateSearchFeed,
} from '../../redux/Styles/actions';
import StaticListHeader from '../../components/StaticListHeader';
import BlurredCardList from '../../components/Base/Lists/BlurredCardList';
import SortingModal from '../../components/Base/Modals/SortingModal';
import SearchHeader from './SearchHeader';
import { reportError } from '../../redux/Errors/actions';
import { createCuratedProductsPaginator } from '../../redux/Inventory/Products/actions';
import { trackScreenView } from '../../lib/GoogleAnalytics';
import ClearHeader from '../../components/ClearHeader';
import { Scaled } from '../..//themes';
import styles from './styles';

const HEADER_SCROLL_DISTANCE = 30;
const HEADER_HEIGHT =
  ifIphoneX(Scaled.screen.width * 0.5) || Scaled.screen.width * 0.4;

const SEARCH_NAV_TOP_MIN =
  ifIphoneX(Scaled.screen.width * 0.05) || Scaled.screen.width * 0.02;
const SEARCH_NAV_TOP_MAX = -Scaled.screen.width * 0.6;

const SCROLL_TO_TOP_SPEED = -300;

const SEARCH_BAR_TOP_MIN =
  ifIphoneX(Scaled.screen.width * 0.12) || Scaled.screen.width * 0.061;
const SEARCH_BAR_TOP_MAX = ifIphoneX(0) || -Scaled.screen.width * 0.2;

const STATIC_SORT_HEADER_TOP =
  ifIphoneX(Scaled.screen.width * 0.56) || Scaled.screen.width * 0.43;

const MIN_INPUT = 0;
const MAX_INPUT = Scaled.screen.width * 0.3;
const MAX_OUTPUT =
  ifIphoneX(Scaled.screen.width * 0.645) || Scaled.screen.width * 0.5;
const MIN_OUTPUT = 0;

const NO_CONTENT_MARGIN_TOP = Scaled.screen.width / 3;

const PRICE_MAX_CEILING = 10000;
const PRICE_MIN_FLOOR = 20;

class SearchScreen extends PureComponent {
  constructor(props) {
    super(props);

    const { pantSize, shoeSize, clothingSize, brandIds } = props.user.data;
    const filteredSizes = `${pantSize}+${shoeSize}+${clothingSize}`;
    const filteredBrands = brandIds.join('+');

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
      curatedPaginator: createCuratedProductsPaginator(),
    };
    this.scrollY = new Animated.Value(0);
    this.searchNavTop = new Animated.Value(SEARCH_NAV_TOP_MIN);
    this.searchBarTop = new Animated.Value(SEARCH_BAR_TOP_MIN);
    this.scrollAnim = new Animated.Value(0);
    this.toggleSortingModal = this.toggleSortingModal.bind(this);
    this.fetchMoreData = this.fetchMoreData.bind(this);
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
    this.refreshData();
    trackScreenView('searchScreen');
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
        this.animateFeed(SEARCH_NAV_TOP_MAX, SEARCH_BAR_TOP_MAX);
      }
    } else if (Math.abs(diff) > 0) {
      if (this.state.isDown === false) {
        this.setState({ isDown: true });
        this.props.dispatch(animateSearchFeed(0));
        this.animateFeed(SEARCH_NAV_TOP_MIN, SEARCH_BAR_TOP_MIN);
      }
    }

    this.scrollAnim = tempScroll;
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
    try {
      const results = await dispatch(
        curatedPaginator.reset({
          subcategories: this.state.filteredSubCategories,
          brands: this.state.filteredBrands,
          sizes: this.state.filteredSizes,
          availability: 'all',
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
      await dispatch(reportError(err));
      return this.setState({ loading: false });
    }
  }

  async fetchMoreData() {
    if (this.state.loading) return;
    const { dispatch } = this.props;
    const { curatedPaginator, sortString } = this.state;
    const priceFloor =
      this.state.priceFloor === PRICE_MIN_FLOOR ? '' : this.state.priceFloor;
    const priceCeiling =
      this.state.priceCeiling === PRICE_MAX_CEILING
        ? ''
        : this.state.priceCeiling;
    try {
      await dispatch(
        curatedPaginator.appendNextPage(this.props.curatedProducts, {
          subcategories: this.state.filteredSubCategories,
          price_floor: priceFloor,
          price_ceiling: priceCeiling,
          brands: this.state.filteredBrands,
          sizes: this.state.filteredSizes,
          availability: 'all',
          sort_string: sortString,
        }),
      );
    } catch (err) {
      dispatch(reportError(err));
    }
  }

  animateFeed(searchNavTop, searchBarTop) {
    Animated.parallel([
      Animated.timing(this.searchNavTop, {
        toValue: searchNavTop,
      }),
      Animated.timing(this.searchBarTop, {
        toValue: searchBarTop,
      }),
    ]).start();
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
    NavigationActions.searchResults({ searchQuery });
  }

  applyFilters(filters) {
    this.setState(
      {
        loading: true,
        filteredSubCategories: filters.filter(
          item => item.key === 'category',
        )[0].value,
        filteredBrands: filters.filter(item => item.key === 'brand')[0].value,
        filteredSizes: filters.filter(item => item.key === 'size')[0].value,
        priceFloor: filters.filter(item => item.key === 'price')[0].values.min,
        priceCeiling: filters.filter(item => item.key === 'price')[0].values
          .max,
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

    return (
      <View style={styles.container}>
        <ClearHeader topOffset={this.searchNavTop} height={HEADER_HEIGHT}>
          <SearchHeader
            searchNavTop={this.searchNavTop}
            applyFilter={this.applyFilters}
          />
          <SearchBar
            searchScrollOffset={this.searchBarTop}
            submitSearch={this.submitSearch}
          />
        </ClearHeader>

        <Animated.View
          style={[styles.headerContainer, { top: STATIC_SORT_HEADER_TOP }]}
        >
          <StaticListHeader
            headerText="Curated for you"
            filterText="Sort"
            animatedOpacity={staticHeaderOpacity}
            onPress={this.toggleSortingModalVisibility}
          />
        </Animated.View>

        <BlurredCardList
          topOffset={listTopOffset}
          cardsIsOffset
          onScroll={this.animateView()}
          data={this.props.curatedProducts}
          loading={this.state.loading}
          keyExtractor="SearchScreenFeed"
          onEndReached={this.fetchMoreData}
          noContentMarginTop={NO_CONTENT_MARGIN_TOP}
          onRefresh={this.onRefresh}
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
};

const mapStateToProps = state => ({
  curatedProducts: state.inventory.products.curated.data,
  isSearchScrolledToTop: state.styles.isSearchScrolledToTop,
  user: state.user,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(SearchScreen);
