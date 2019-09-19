import React, { Component } from 'react';
import {
  Text,
  View,
  Keyboard,
  TouchableWithoutFeedback,
  Animated,
  Dimensions,
  LayoutAnimation,
} from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import styles from './styles';
import { Images, Scaled } from '../../themes';
import SettingsCustomNavBar from '../../components/Base/NavBars/SettingsCustomNavBar';
import AnimatedGridList from '../../components/Base/Lists/AnimatedGridList';
import {
  createSearchedProductsPaginator,
  indexFilteredProducts,
} from '../../redux/Inventory/Products/actions';
import { reportError } from '../../redux/Errors/actions';
import { springAnimation } from '../../lib/utils/AnimationUtils';
import SearchBar from '../../components/Base/TextInputs/SearchBar';
import {
  GA_ACTIONS,
  GA_CATEGORIES,
  trackScreenEvent,
} from '../../lib/GoogleAnalytics';
import AnimatedTrendingCard from '../../components/Base/ListItems/AnimatedTrendingCard';
import AnimatedListingsCard from '../../components/Base/ListItems/AnimatedListingsCard';
import ListingSearchLoader from '../../components/Lottie/Loaders/ListingSearchLoader';
import ClearHeader from '../../components/ClearHeader';

const SEARCH_BAR_TOP_MIN = Scaled.screen.width / 15;
const SEARCH_BAR_TOP_MAX = Scaled.screen.width / 10;

const SEARCH_CONTAINER_TOP_MIN = Scaled.navBarOffset;
const SEARCH_CONTAINER_TOP_MAX = -20;

const SCREEN_HEIGHT = Dimensions.get('window').height;
const TRENDING_PADDING = SCREEN_HEIGHT / 8;
const TRENDING_MARGIN_TOP = ifIphoneX(90) || TRENDING_PADDING;

const MAX_TOP_VALUE = 120;
const MIN_TOP_VALUE = 0;
const MIN_DISTANCE_TRAVELED = 100;
const DEFAULT_LIST_POSITION = 0;
const CALLBACK_FOR_NAVIGATION = 500;

class NewSellItemScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isGridView: false,
      searchSubmitted: false,
      loading: false,
      isDown: true,
      refreshing: false,
      isMounted: false,
      trendingLoading: false,
      searchContainerTopOffset: SEARCH_CONTAINER_TOP_MIN,
      searchBarTopOffset: SEARCH_BAR_TOP_MIN,
      paginator: createSearchedProductsPaginator(),
      searchBarTop: new Animated.Value(SEARCH_BAR_TOP_MIN),
      searchText: '',
      orders: [],
    };

    this.scrollAnim = 0;
    this.scrollY = new Animated.Value(0);
    this.fetchingMoreData = false;
    this.onScroll = this.onScroll.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.trackSearchTermToSell = this.trackSearchTermToSell.bind(this);
    this.clearSearchText = this.clearSearchText.bind(this);
    this.searchForProduct = this.searchForProduct.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.renderSearchResults = this.renderSearchResults.bind(this);
    this.searchBarIconPressed = this.searchBarIconPressed.bind(this);
    this.renderTrendingItem = this.renderTrendingItem.bind(this);
    this.renderSearchResultItem = this.renderSearchResultItem.bind(this);
    this.clampedScrollInit = this.clampedScrollInit.bind(this);
    this.fetchTrendingProducts = this.fetchTrendingProducts.bind(this);
    this.navBarRightOnPress = this.navBarRightOnPress.bind(this);
  }

  async componentDidMount() {
    setTimeout(this.fetchTrendingProducts, CALLBACK_FOR_NAVIGATION);
  }

  componentWillReceiveProps(nextProps) {
    if (this.props.clearSearchText !== nextProps.clearSearchText) {
      this.clearSearchText();
    }
  }

  componentWillUpdate() {
    if (this.state.isMounted) {
      return LayoutAnimation.configureNext(springAnimation);
    }
    return LayoutAnimation.configureNext(null);
  }

  componentWillUnmount() {
    return LayoutAnimation.configureNext(null);
  }

  onScroll(event) {
    const { searchedProducts } = this.props;
    const windowHeight = Dimensions.get('window').height;
    const { height } = event.nativeEvent.contentSize;
    const offset = event.nativeEvent.contentOffset.y;
    if (windowHeight + offset >= height && searchedProducts.length > 0) {
      if (!this.fetchingMoreData) {
        this.fetchMoreData();
      }
    }

    const diff = offset - this.scrollAnim;

    if (diff > 0 && Math.abs(diff) > 0) {
      if (this.state.isDown === true) {
        if (offset < 30) {
          return;
        }

        this.setState({ isDown: false });
        this.animateTopBar(SEARCH_BAR_TOP_MAX, SEARCH_CONTAINER_TOP_MAX);
      }
    } else if (Math.abs(diff) > 0) {
      if (this.state.isDown === false) {
        this.setState({ isDown: true });
        this.animateTopBar(SEARCH_BAR_TOP_MIN, SEARCH_CONTAINER_TOP_MIN);
      }
    }

    this.scrollAnim = offset;
  }

  async onRefresh() {
    if (this.state.refreshing) return;
    this.setState({ refreshing: true });
    await this.searchForProduct();
    this.setState({ refreshing: false });
  }

  async fetchTrendingProducts() {
    await this.setState({ trendingLoading: true });
    const orders = await this.props.dispatch(
      indexFilteredProducts({ sort_string: 'new_orders', sort_order: 'desc' }),
    );

    this.setState({ orders, trendingLoading: false });
  }

  async handleSubmit(searchText) {
    await this.setState({ searchText });
    await this.searchForProduct();
    await this.trackSearchTermToSell();
  }

  async searchForProduct() {
    const { paginator, searchText } = this.state;
    this.setState({ loading: true });
    try {
      await this.props.dispatch(paginator.reset({ q: searchText }));
      this.setState({
        searchSubmitted: true,
        loading: false,
        isMounted: true,
      });
    } catch (err) {
      this.setState({
        searchSubmitted: true,
        loading: false,
        isMounted: true,
      });
      await this.props.dispatch(reportError(err));
    }
  }

  fadeBarButton() {
    if (this.state.searchSubmitted) {
      return this.state.isGridView ? Images.gridSingle : Images.gridCascade;
    }
    return null;
  }

  animateTopBar(searchBarTopOffset, searchContainerTopOffset) {
    this.setState({ searchBarTopOffset, searchContainerTopOffset });
  }

  clearSearchText() {
    if (this.state.searchText !== '') {
      this.setState({ searchText: '', searchSubmitted: false });
    }
  }

  async fetchMoreData() {
    const { dispatch } = this.props;
    const { paginator, searchText } = this.state;
    this.fetchingMoreData = true;
    try {
      await dispatch(
        paginator.appendNextPage(this.props.searchedProducts, {
          q: searchText,
        }),
      );

      this.fetchingMoreData = false;
    } catch (err) {
      dispatch(reportError(err));
      this.fetchingMoreData = false;
    }
  }

  trackSearchTermToSell() {
    const { searchText: term } = this.state;
    const { buttonPressed: category } = GA_CATEGORIES;
    const { searchToSell: action } = GA_ACTIONS;
    const payload = {
      label: term,
    };
    trackScreenEvent(category, action, payload);
  }

  searchBarIconPressed() {
    this.setState({ searchText: '', searchSubmitted: false });
  }

  renderSearchResultItem(data) {
    return data.map((item, index) => (
      <AnimatedListingsCard
        title={item.name}
        index={index}
        imageSource={item.photos[0]}
        key={`AnimatingSellCardIndex${index}`}
        isGridView={this.state.isGridView}
        onPress={() => {
          LayoutAnimation.configureNext(null);
          NavigationActions.sellItemSizes({
            product: item,
            accessedFromProfile: this.props.accessedFromProfile,
            newListing: { isNew: true },
          });
        }}
      />
    ));
  }

  renderTrendingItem(data, animatedValue) {
    const { isGridView } = this.state;
    return data.filter(item => item.last_sold_at).map((item, index) => (
      <AnimatedTrendingCard
        product={item}
        navProps={this.props}
        index={index}
        isGridView={isGridView}
        key={`AnimatedTrendingCardIndex${index}`}
        animatedValue={animatedValue}
        onPress={() => {
          LayoutAnimation.configureNext(null);
          NavigationActions.sellItemSizes({
            product: item,
            accessedFromProfile: this.props.accessedFromProfile,
            newListing: { isNew: true },
          });
        }}
      />
    ));
  }

  renderTrendingList() {
    return (
      <View style={styles.startSearchText}>
        <Text style={styles.noInputText}>Trending Products</Text>
        <AnimatedGridList
          isListingsSearchPage
          data={this.state.orders}
          dataLength={this.state.orders.length}
          loading={this.state.trendingLoading}
          marginTop={TRENDING_MARGIN_TOP}
          centerContent={false}
          isMounted
          loader={<ListingSearchLoader bottom={-Scaled.screen.width * 0.1} />}
          renderItem={this.renderTrendingItem}
          decelerationRate={0}
        />
      </View>
    );
  }

  clampedScrollInit() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      {
        listener: event => this.onScroll(event),
      },
    );
  }

  renderSearchResults() {
    const { isGridView } = this.state;
    if (this.state.searchText !== '' && this.state.searchSubmitted) {
      const listTop = this.scrollY.interpolate({
        inputRange: [DEFAULT_LIST_POSITION, MIN_DISTANCE_TRAVELED],
        outputRange: [MAX_TOP_VALUE, MIN_TOP_VALUE],
        extrapolate: 'clamp',
      });

      return (
        <Animated.View style={{ flex: 1, top: listTop }}>
          <AnimatedGridList
            contentInset={{ bottom: isGridView ? 100 : 50 }}
            data={this.props.searchedProducts}
            dataLength={this.props.searchedProducts.length}
            isGridView={isGridView}
            onScroll={this.clampedScrollInit()}
            addNewItemView
            loading={this.state.loading}
            refreshing={this.state.refreshing}
            onRefresh={this.onRefresh}
            isMounted={this.state.isMounted}
            renderItem={this.renderSearchResultItem}
            decelerationRate={1}
            loader={<ListingSearchLoader height={300} />}
          />
        </Animated.View>
      );
    }

    return this.renderTrendingList();
  }

  navBarRightOnPress() {
    this.setState({ isGridView: !this.state.isGridView });
  }

  render() {
    const { searchContainerTopOffset, searchBarTopOffset } = this.state;
    const { isTabView } = this.props;
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.containerView}>
          <ClearHeader
            topOffset={searchContainerTopOffset}
            height={Scaled.screen.width * 0.2}
          >
            {!isTabView && (
              <SettingsCustomNavBar
                title=""
                isWhite={false}
                top={0}
                leftImage={Images.backArrowIcon}
                onPressLeft={NavigationActions.pop}
                rightImage={this.fadeBarButton()}
                onPressRight={this.navBarRightOnPress}
              />
            )}
            <SearchBar
              searchScrollOffset={this.state.searchBarTop}
              top={searchBarTopOffset}
              submitSearch={this.handleSubmit}
              placeholder="Search for an item to sell..."
              iconPressed={this.searchBarIconPressed}
            />
          </ClearHeader>

          <View style={styles.searchResultsContainer}>
            {this.renderSearchResults()}
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

NewSellItemScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  searchedProducts: PropTypes.arrayOf(
    PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string),
    }),
  ).isRequired,
  isTabView: PropTypes.bool,
  accessedFromProfile: PropTypes.bool,
  clearSearchText: PropTypes.bool,
};

NewSellItemScreen.defaultProps = {
  isTabView: false,
  accessedFromProfile: false,
  clearSearchText: false,
};

const mapStateToProps = state => ({
  searchedProducts: state.inventory.products.search.data,
  popularProducts: state.inventory.products.popular.data,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(NewSellItemScreen);
