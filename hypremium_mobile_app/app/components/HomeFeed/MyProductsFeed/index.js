import React, { Component } from 'react';
import { Navigation } from 'react-native-navigation';
import { Animated, RefreshControl, ScrollView, View } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import * as Animatable from 'react-native-animatable';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import BestDealsList from '../../Base/Lists/BestDealsList';
import BrandCardList from '../../Base/Lists/BrandCardList';
import TrendingList from '../../Base/Lists/TrendingList';
import FeaturedList from '../../Base/Lists/FeaturedList';
import HighestOffersList from '../../Base/Lists/HighestOffersList';
import CategoriesHorizontalList from '../../Base/Lists/CategoriesHorizontalList';
import BlurredCardList from '../../Base/Lists/BlurredCardList';
import FilterManager from '../../FilterManager';
import { animateHomeScroll } from '../../../redux/Styles/actions';
import { scrollTracker } from '../../../lib/GoogleAnalytics';
import HeaderWithRightComponent from '../../Base/Views/HeaderWithRightComponent';
import Divider from '../../Base/Views/Divider';
import { Scaled, Styles } from '../../../themes';
import { refreshMainTab1 } from '../../../redux/store/bulk-loaders';
import SpinningCircleLoader from '../../Lottie/SpinningCircleLoader';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';
import DoubleTap from '../../../lib/utils/DoubleTap';
import {
  createMainProductsPaginator,
  refreshMainProducts,
} from '../../../redux/Inventory/Products/actions';
import { fetchFeatures } from '../../../redux/Inventory/Features/actions';
import { oneButtonAlert } from '../../../lib/utils/AlertUtils';

const MIN_INPUT = 0;
const MAX_INPUT = 150;
const { height, width } = Scaled.screen;
const MAX_TOP = ifIphoneX(height * 0.19) || height * 0.21;
const MIN_TOP = 0;
const NO_CONTENT_MARGIN_TOP = width / 2.7;
const STORE_SCREEN = 0;

export const mainProductsPaginator = createMainProductsPaginator();

class MyProductsFeed extends Component {
  static recordStartPosition(e) {
    scrollTracker.startPosition = e.nativeEvent.contentOffset.y;
  }

  static recordDistanceScrolled(e) {
    const endpoint = e.nativeEvent.contentOffset.y;
    scrollTracker.recordDistanceTraveled(endpoint);
  }

  constructor(props) {
    super(props);
    this.state = {
      shopAllList: true,
      refreshing: false,
      isMounted: false,
      animationPlaying: false,
      intialSetupComplete: true,
      paginating: false,
      resultsLength: null,
      pageHasMounted: false,
      // for floating button:
      filterButtonOffsetY: 0,
      filterButtonIsVisible: false,
    };

    this.scrollY = new Animated.Value(0);
    this.doubleTap = new DoubleTap();
    this.clampedScrollInit = this.clampedScrollInit.bind(this);
    this.registerScrollRef = this.registerScrollRef.bind(this);
    this.handleTabSelect = this.handleTabSelect.bind(this);
    this.registerFeaturedContainerRef = this.registerFeaturedContainerRef.bind(
      this,
    );
    this.registerBrandsContainerRef = this.registerBrandsContainerRef.bind(
      this,
    );
    this.registerTrendingContainerRef = this.registerTrendingContainerRef.bind(
      this,
    );
    this.refreshData = this.refreshData.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.setFilterButtonOffsetY = this.setFilterButtonOffsetY.bind(this);
    Navigation.events().registerBottomTabSelectedListener(this.handleTabSelect);
    Navigation.events().bindComponent(this);
    this.scrollView = { scrollTo: () => {} };
  }

  componentDidMount() {
    this.fetchData();
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.isHomeScrolledToTop === true) {
      if (!this.scrollView) return;
      this.scrollView.scrollTo({
        x: 0,
        y: 0,
        animated: true,
      });
      this.props.dispatch(animateHomeScroll(false));
    }

    if (nextProps.loading !== this.state.animationPlaying) {
      this.setState({ animationPlaying: true });
    }
  }

  shouldComponentUpdate(nextProps) {
    if (!this.state.isMounted) {
      return true;
    }

    return nextProps.currentIndex === this.props.index;
  }

  async onRefresh() {
    if (this.state.refreshing) return;
    await this.setState({ refreshing: true });
    await this.props.dispatch(refreshMainTab1());
    await this.refreshData();
    await this.setState({ refreshing: false });
  }

  onScroll(event) {
    this.props.onScroll(event);
    const scrollOffsetY = event.nativeEvent.contentOffset.y;

    if (scrollOffsetY > 50) {
      if (this.state.shopAllList) {
        this.setState({ shopAllList: false });
        if (!this.shopAllList) return;
        this.shopAllList.fadeInUp();
      }
    }

    const { contentSize } = event.nativeEvent;
    if (Scaled.screen.height + scrollOffsetY >= contentSize.height) {
      this.fetchMainProducts();
    }

    // filter button show / hide
    const { filterButtonOffsetY, filterButtonIsVisible } = this.state;
    if (filterButtonOffsetY < scrollOffsetY && !filterButtonIsVisible) {
      this.setState({ filterButtonIsVisible: true });
    } else if (filterButtonOffsetY > scrollOffsetY && filterButtonIsVisible) {
      this.setState({ filterButtonIsVisible: false });
    }
  }

  setFilterButtonOffsetY(filterButtonOffsetY) {
    this.setState({ filterButtonOffsetY });
  }

  clampedScrollInit() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      {
        listener: event => {
          this.onScroll(event);
        },
      },
    );
  }

  async fetchMainProducts() {
    const { paginating, resultsLength } = this.state;
    if (paginating || this.props.allProducts.length < 20 || resultsLength === 0)
      return;

    await this.setState({ paginating: true });
    const { dispatch } = this.props;

    try {
      const results = await dispatch(
        mainProductsPaginator.appendNextPage(this.props.allProducts, {
          subcategories: this.props.filters.filteredSubCategories,
          brands: this.props.filters.filteredBrands,
          sizes: this.props.filters.filteredSizes,
          availability: this.props.filters.availability,
          price_floor: this.props.filters.priceFloor,
          price_ceiling: this.props.filters.priceCeiling,
        }),
      );
      await this.setState({ resultsLength: results.length });
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
    }
    this.setState({ paginating: false });
  }

  componentDidAppear() {
    this.setState({ pageHasMounted: true });
  }

  async refreshData() {
    const { dispatch } = this.props;
    if (this.state.loading) return;
    this.setState({ loading: true });

    try {
      await dispatch(
        mainProductsPaginator.reset({
          subcategories: this.props.filters.filteredSubCategories,
          brands: this.props.filters.filteredBrands,
          sizes: this.props.filters.filteredSizes,
          availability: this.props.filters.availability,
          price_floor: this.props.filters.priceFloor,
          price_ceiling: this.props.filters.priceCeiling,
        }),
      );
    } catch (err) {
      // TODO investigate modal presentation that locks user.
      setTimeout(() => {
        const message = reportError(err);
        oneButtonAlert('', message, { text: 'continue' });
      }, 700);
    }
    this.setState({ loading: false });
  }

  async fetchData() {
    try {
      await Promise.all([
        this.props.dispatch(refreshMainTab1()),
        this.props.dispatch(fetchFeatures()),
        this.props.dispatch(refreshMainProducts({ availability: 'all' })),
      ]);
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
    }

    setTimeout(() => {
      this.setState({ intialSetupComplete: false });
      this.featuredContainer.fadeInLeft();
      this.brandsContainer.fadeInRight();
      this.trendingContainer.fadeInUp();
    }, this.state.pageHasMounted ? 0 : 500);
  }

  registerScrollRef(ref) {
    this.scrollView = ref;
  }

  handleTabSelect({ selectedTabIndex }) {
    if (selectedTabIndex === STORE_SCREEN) {
      this.doubleTap.registerTap(new Date(), () => {
        if (this.doubleTap.isDoubleTapped() && this.scrollView) {
          this.scrollView.scrollTo({ x: 0, y: 0, animated: true });
        }
      });
    }
  }

  registerFeaturedContainerRef(ref) {
    this.featuredContainer = ref;
  }
  registerBrandsContainerRef(ref) {
    this.brandsContainer = ref;
  }
  registerTrendingContainerRef(ref) {
    this.trendingContainer = ref;
  }

  render() {
    const listTop = this.scrollY.interpolate({
      inputRange: [MIN_INPUT, MAX_INPUT],
      outputRange: [MAX_TOP, MIN_TOP],
      extrapolate: 'clamp',
    });

    if (this.state.intialSetupComplete) {
      return <SpinningCircleLoader isFullScreen isDark />;
    }

    return (
      <Animated.View
        style={{
          flex: 1,
          top: listTop,
          overflow: 'hidden',
        }}
        removeClippedSubViews
      >
        <ScrollView
          removeClippedSubViews
          style={{ flex: 1, overflow: 'hidden' }}
          scrollsToTop={false}
          scrollToTop={false}
          ref={this.registerScrollRef}
          onScrollBeginDrag={MyProductsFeed.recordStartPosition}
          onScroll={this.clampedScrollInit()}
          onScrollEndDrag={MyProductsFeed.recordDistanceScrolled}
          onMomentumScrollEnd={MyProductsFeed.recordDistanceScrolled}
          contentInset={{ bottom: Styles.listContentInset }}
          scrollEventThrottle={15}
          contentContainerStyle={{ overflow: 'hidden' }}
          refreshControl={
            <RefreshControl
              refreshing={this.state.refreshing}
              onRefresh={this.onRefresh}
              tintColor="black"
            />
          }
        >
          <Animatable.View
            style={{ opacity: 0 }}
            ref={this.registerFeaturedContainerRef}
            useNativeDriver
          >
            <FeaturedList componentId={this.props.componentId} />
          </Animatable.View>
          <Animatable.View
            style={{ opacity: 0 }}
            ref={this.registerBrandsContainerRef}
            useNativeDriver
          >
            <BrandCardList componentId={this.props.componentId} />
          </Animatable.View>
          <Animatable.View
            style={{ opacity: 0 }}
            ref={this.registerTrendingContainerRef}
            useNativeDriver
          >
            <TrendingList componentId={this.props.componentId} />
          </Animatable.View>
          <BestDealsList componentId={this.props.componentId} />
          <HighestOffersList componentId={this.props.componentId} />
          <CategoriesHorizontalList componentId={this.props.componentId} />
          <Divider />
          <HeaderWithRightComponent
            text="Shop All"
            customRightComponent={<View />}
          />
          <BlurredCardList
            cardsIsOffset={false}
            componentId={this.props.componentId}
            keyExtractor="MyProductsFeed"
            data={this.props.allProducts}
            scrollEnabled={false}
            paginating={this.state.paginating}
            loading={this.props.loading}
            refreshing={this.state.refreshing}
            noResultsText="No products found. Please try refreshing."
            noContentMarginTop={NO_CONTENT_MARGIN_TOP}
            showHeaderWithFilter
            marginTop={Scaled.screen.width * 0.055}
          />
        </ScrollView>
        <FilterManager
          brandsIsVisible
          categoriesIsVisible
          setFilterButtonOffsetY={this.setFilterButtonOffsetY}
          filterButtonIsVisible={this.state.filterButtonIsVisible}
        />
      </Animated.View>
    );
  }
}

MyProductsFeed.propTypes = {
  loading: PropTypes.bool.isRequired,
  dispatch: PropTypes.func,
  isHomeScrolledToTop: PropTypes.bool.isRequired,
  onScroll: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  allProducts: PropTypes.arrayOf(
    PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string).isRequired,
    }),
  ).isRequired,
  currentIndex: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
  filters: PropTypes.shape({
    filteredSubCategories: PropTypes.string,
    filteredBrands: PropTypes.string,
    filteredSizes: PropTypes.string,
    availability: PropTypes.string,
    priceFloor: PropTypes.string,
    priceCeiling: PropTypes.string,
  }).isRequired,
};

MyProductsFeed.defaultProps = {
  dispatch: () => null,
};

const mapStateToProps = state => ({
  isHomeScrolledToTop: state.styles.isHomeScrolledToTop,
  allProducts: state.inventory.products.main.data,
  currentTabBarItem: state.styles.currentTabBarItem,
  filters: state.filter.appliedFilters,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(MyProductsFeed);
