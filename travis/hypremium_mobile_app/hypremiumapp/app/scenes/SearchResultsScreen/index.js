import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { View, Animated, LayoutAnimation } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import SortingModal from '../../components/Base/Modals/SortingModal';
import StaticListHeader from '../../components/StaticListHeader';
import SearchBar from '../../components/Base/TextInputs/SearchBar';
import styles from './styles';
import { Images, Scaled } from '../../themes';
import { toggleSearchResultsGrid } from '../../redux/Styles/actions';
import SettingsCustomNavBar from '../../components/Base/NavBars/SettingsCustomNavBar';
import NoSearchResults from './NoSearchResults';
import { createSearchedProductsPaginator } from '../../redux/Inventory/Products/actions';
import { springAnimation } from '../../lib/utils/AnimationUtils';
import AnimatedGridList from '../../components/Base/Lists/AnimatedGridList';
import { reportError } from '../../redux/Errors/actions';
import AnimatedSearchResultsCard from '../../components/Base/ListItems/AnimatedSearchResultsCard';
import ClearHeader from '../../components/ClearHeader';
import ListingSearchLoader from '../../components/Lottie/Loaders/ListingSearchLoader';

const PRICE_MAX_CEILING = 10000;
const PRICE_MIN_FLOOR = 20;

const NAV_BAR_MARGIN_TOP =
  ifIphoneX(Scaled.screen.width * 0.04) || Scaled.screen.width * 0.03;
const MIN_INPUT = 0;
const MAX_INPUT = Scaled.screen.width * 0.3;
const MAX_OUTPUT =
  ifIphoneX(Scaled.screen.width * 0.5) || Scaled.screen.width * 0.45;
const MIN_OUTPUT = 0;

const processAvatar = av => {
  if (av.length === 0 || av === 'default_avatar.png') {
    return Images.defaultProfileIcon;
  }
  return {
    uri: av,
  };
};

const HEADER_SCROLL_DISTANCE = 100;
const HEADER_HEIGHT =
  ifIphoneX(Scaled.screen.width * 0.5) || Scaled.screen.width * 0.4;

const SEARCH_BAR_TOP_MIN = ifIphoneX(50) || Scaled.screen.width * 0.1;
const SEARCH_BAR_TOP_MAX =
  ifIphoneX(Scaled.screen.width * 0.02) || -Scaled.screen.width * 0.144;

const SEARCH_NAV_TOP_MIN = 0;
const SEARCH_NAV_TOP_MAX = -200;
const REFRESH_DATA_DELAY = 500;

class SearchResultsScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      loading: false,
      sortingModalVisible: false,
      isDown: true,
      isMounted: false,
      searchResultsPaginator: createSearchedProductsPaginator(),
      searchText: this.props.searchQuery,
      filteredSubCategories: '',
      filteredBrands: '',
      filteredSizes: '',
      priceFloor: PRICE_MIN_FLOOR,
      priceCeiling: PRICE_MAX_CEILING,
      sortString: '',
      refreshing: false,
    };
    this.searchNavTop = new Animated.Value(SEARCH_NAV_TOP_MIN);
    this.searchBarTop = new Animated.Value(SEARCH_BAR_TOP_MIN);
    this.scrollAnim = new Animated.Value(0);
    this.scrollY = new Animated.Value(0);
    this.fetchingMoreData = false;
    this.toggleSortingModal = this.toggleSortingModal.bind(this);
    this.updateSearchResults = this.updateSearchResults.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.applyFilters = this.applyFilters.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.openSortingModal = this.openSortingModal.bind(this);
    this.createAnimatedGridListRef = this.createAnimatedGridListRef.bind(this);
    this.refreshData = this.refreshData.bind(this);
  }

  componentDidMount() {
    setTimeout(this.refreshData, REFRESH_DATA_DELAY);
  }

  componentWillUpdate() {
    if (this.state.isMounted) {
      return LayoutAnimation.configureNext(springAnimation);
    }
    return LayoutAnimation.configureNext(null);
  }

  componentWillUnmount() {
    LayoutAnimation.configureNext(null);
  }

  onScroll(e) {
    if (this.state.loading) return;
    const tempScroll = e.nativeEvent.contentOffset.y;
    const diff = tempScroll - this.scrollAnim;

    if (diff > 0 && Math.abs(diff) > 0) {
      if (this.state.isDown === true) {
        if (tempScroll < 30) {
          return;
        }

        this.setState({ isDown: false });
        this.animateFeed(SEARCH_NAV_TOP_MAX, SEARCH_BAR_TOP_MAX);
      }
    } else if (Math.abs(diff) > 0) {
      if (this.state.isDown === false) {
        this.setState({ isDown: true });
        this.animateFeed(SEARCH_NAV_TOP_MIN, SEARCH_BAR_TOP_MIN);
      }
    }

    this.scrollAnim = tempScroll;

    const { layoutMeasurement, contentOffset, contentSize } = e.nativeEvent;

    const paddingToBottom = 100;
    if (
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom
    ) {
      if (!this.fetchingMoreData) {
        this.fetchMoreData();
      }
    }
  }

  async onRefresh() {
    if (this.state.refreshing) return;
    this.setState({ refreshing: true });
    await this.refreshData();
    this.setState({ refreshing: false });
  }

  async refreshData() {
    if (this.state.loading) return;
    this.setState({ isMounted: true });
    const { dispatch } = this.props;
    const { searchResultsPaginator, sortString } = this.state;
    const priceFloor =
      this.state.priceFloor === PRICE_MIN_FLOOR ? '' : this.state.priceFloor;
    const priceCeiling =
      this.state.priceCeiling === PRICE_MAX_CEILING
        ? ''
        : this.state.priceCeiling;
    this.setState({ loading: true });
    const results = await dispatch(
      searchResultsPaginator.reset({
        q: this.state.searchText,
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
      this.setState({ loading: false });
      return;
    }
    this.setState({ loading: false });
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

  async fetchMoreData() {
    if (this.state.loading) return;
    const { dispatch, searchQuery, searchedProducts } = this.props;
    const { searchResultsPaginator, sortString } = this.state;
    const priceFloor =
      this.state.priceFloor === PRICE_MIN_FLOOR ? '' : this.state.priceFloor;
    const priceCeiling =
      this.state.priceCeiling === PRICE_MAX_CEILING
        ? ''
        : this.state.priceCeiling;
    this.fetchingMoreData = true;

    try {
      await dispatch(
        searchResultsPaginator.appendNextPage(searchedProducts.data, {
          q: searchQuery,
          subcategories: this.state.filteredSubCategories,
          brands: this.state.filteredBrands,
          sizes: this.state.filteredSizes,
          availability: 'all',
          sort_string: sortString,
          price_floor: priceFloor,
          price_ceiling: priceCeiling,
        }),
      );
      this.fetchingMoreData = false;
    } catch (err) {
      dispatch(reportError(err));
      this.fetchingMoreData = false;
    }
  }

  toggleSortingModal(index) {
    this.setState({ sortingModalVisible: false });
    if (index === 0) {
      this.setState({ sortString: 'popular' }, this.refreshData);
    } else if (index === 1) {
      this.setState({ sortString: 'new' }, this.refreshData);
    } else if (index === 2) {
      this.setState({ sortString: 'lowest_price' }, this.refreshData);
    } else if (index === 3) {
      this.setState({ sortString: 'highest_price' }, this.refreshData);
    }
  }

  openSortingModal() {
    this.setState({ sortingModalVisible: true });
  }

  updateSearchResults(searchText) {
    this.setState({ searchText }, this.refreshData);
  }

  animateView() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      {
        listener: event => this.onScroll(event),
      },
    );
  }

  applyFilters(filters) {
    this.animatedGridList.resetScrollPosition();

    this.setState(
      {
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

  createAnimatedGridListRef(ref) {
    this.animatedGridList = ref;
  }

  renderSearchResults() {
    const { data } = this.props.searchedProducts;
    const { isGridView } = this.props;

    return (
      <Animated.View style={[styles.resultsContainer]}>
        <AnimatedGridList
          ref={this.createAnimatedGridListRef}
          data={data}
          dataLength={data.length}
          isSearchResultsPage
          onScroll={this.animateView()}
          isGridView={this.props.isGridView}
          contentInset={{ bottom: isGridView ? 0 : 100 }}
          marginTop={
            isGridView ? Scaled.screen.width * 0.4 : Scaled.screen.width * 0.3
          }
          centerContent
          refreshing={this.state.refreshing}
          onRefresh={this.onRefresh}
          loading={this.state.loading}
          isMounted={this.state.isMounted}
          loader={<ListingSearchLoader />}
          renderItem={this.renderItem}
          emptyContainer={
            <NoSearchResults
              searchText={this.state.searchText}
              searchQuery={this.props.searchQuery}
            />
          }
        />
      </Animated.View>
    );
  }

  renderItem(data) {
    return data.map((item, index) => (
      <AnimatedSearchResultsCard
        item={item}
        index={index}
        navProps={this.props}
        imageSource={item.photos_thumb[0]}
        key={`AnimatingSellCardIndex${index}`}
        isGridView={this.props.isGridView}
      />
    ));
  }

  render() {
    const { isGridView, toggleGridView } = this.props;
    const flatListTop = this.scrollY.interpolate({
      inputRange: [MIN_INPUT, MAX_INPUT],
      outputRange: [MAX_OUTPUT, MIN_OUTPUT],
      extrapolate: 'clamp',
    });

    const staticHeaderOpacity = this.scrollY.interpolate({
      inputRange: [0, HEADER_SCROLL_DISTANCE],
      outputRange: [1, 0],
      extrapolate: 'clamp',
    });

    return (
      <View style={{ flex: 1 }}>
        <ClearHeader topOffset={this.searchNavTop} height={HEADER_HEIGHT}>
          <SettingsCustomNavBar
            title=""
            marginHorizontal={Scaled.screen.width * 0.08}
            isWhite={false}
            leftImage={Images.backArrowIcon}
            rightImage={
              this.props.isGridView ? Images.gridSingle : Images.gridCascade
            }
            marginTop={NAV_BAR_MARGIN_TOP}
            onPressLeft={NavigationActions.pop}
            onPressRight={() => toggleGridView(isGridView)}
          />
          <SearchBar
            searchScrollOffset={this.searchBarTop}
            submitSearch={this.updateSearchResults}
            searchResultsOpen
            searchText={this.state.searchText}
          />
        </ClearHeader>

        <Animated.View
          style={{
            marginTop: flatListTop,
            flex: 1,
          }}
        >
          <StaticListHeader
            headerText="Search Results."
            filterText={`${this.state.searchResultsPaginator.count} Results `}
            onPress={this.openSortingModal}
            animatedOpacity={staticHeaderOpacity}
          />

          {/* TODO add back with new animation to not be obscured by searchbar*/}
          {/*<Animated.View*/}
          {/*style={[styles.filterButtonContainer, { marginTop: flatListTop }]}*/}
          {/*>*/}
          {/*<SearchResultsFilterManager*/}
          {/*brandsIsVisible*/}
          {/*categoriesIsVisible*/}
          {/*applyFilter={this.applyFilters}*/}
          {/*/>*/}
          {/*</Animated.View>*/}

          {this.renderSearchResults()}
        </Animated.View>
        <SortingModal
          modalVisibility={this.state.sortingModalVisible}
          closeModal={this.toggleSortingModal}
        />
      </View>
    );
  }
}

SearchResultsScreen.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  isGridView: PropTypes.bool.isRequired,
  toggleGridView: PropTypes.func.isRequired,
  searchedProducts: PropTypes.shape({
    data: PropTypes.arrayOf(
      PropTypes.shape({
        listings: PropTypes.arrayOf(
          PropTypes.shape({
            asking_price: PropTypes.number.isRequired,
          }).isRequired,
        ).isRequired,
      }).isRequired,
    ).isRequired,
  }).isRequired,
};

const mapStateToProps = state => ({
  avatar: processAvatar(state.user.data.avatar),
  isGridView: state.styles.gridButtonData.searchResultsTabGrid,
  searchedProducts: state.inventory.products.search,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
  toggleGridView: isGridView => dispatch(toggleSearchResultsGrid(isGridView)),
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(SearchResultsScreen);
