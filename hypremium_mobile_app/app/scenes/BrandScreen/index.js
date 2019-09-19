import React, { Component } from 'react';
import { View, Text, Animated } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import CustomNavBar from '../../components/Base/NavBars/CustomNavBar';
import FilterManager from '../../components/FilterManager';
import { Images, Scaled } from '../../themes';
import styles from './styles';
import BlurredCardList from '../../components/Base/Lists/BlurredCardList';
import SortButton from '../../components/Base/Buttons/SortButton';
import SortingModal from '../../components/Base/Modals/SortingModal';
import { reportError } from '../../lib/utils/ErrorHandling/ErrorHandling';
import { createBrandsProductPaginator } from '../../redux/Inventory/Products/actions';
import ClearHeader from '../../components/ClearHeader';
import SpinningCircleLoader from '../../components/Lottie/SpinningCircleLoader';

const NAV_TOP_MIN = ifIphoneX(50) || 35;
const NAV_TOP_MAX = -25;
const SCREEN_WIDTH = Scaled.screen.width;
const SORT_TOP_ALL_PHONES = 5 + SCREEN_WIDTH / 15;
const SORT_TOP = ifIphoneX(40) || SORT_TOP_ALL_PHONES;
const SCROLL_TOP_MARGIN = Scaled.screen.width * 0.02;
const MIN_OFF_SET = 0;
const MAX_OFF_SET = Scaled.screen.width * 0.4;
const MIN_SCROLLED_DISTANCE = 200;
const NO_CONTENT_MARGIN_TOP = Scaled.screen.width / 2.7;
const REFRESH_DATA_DELAY = 500;
const MINIMUM_TO_PAGINATE = 20;

class BrandScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      sortingModalVisible: false,
      filteredBrands: `${this.props.item.id}`,
      sortString: '',
      loading: true,
      isDown: true,
      refreshing: false,
      brandsPaginator: createBrandsProductPaginator(),
      paginating: false,
      // filter handler
      filterButtonIsVisible: true,
    };

    this.navTopOffset = new Animated.Value(NAV_TOP_MIN);
    this.scrollY = new Animated.Value(0);
    this.prevScrollYPosition = 0;
    this.refreshData = this.refreshData.bind(this);
    this.toggleSortingModal = this.toggleSortingModal.bind(this);
    this.onEndReached = this.onEndReached.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.onScroll = this.onScroll.bind(this);
    this.onPressLeft = this.onPressLeft.bind(this);
    this.showSortingModal = this.showSortingModal.bind(this);
  }

  componentDidMount() {
    setTimeout(this.refreshData, REFRESH_DATA_DELAY);
  }

  shouldComponentUpdate(nextProps) {
    if (this.props.brandProducts.data.length > 0) {
      if (nextProps.brandProducts.data.length === 0) return true;
      const { id: pageBrand } = this.props.item;
      const { brand_id: currentBrand } = this.props.brandProducts.data[0];
      const { brand_id: incomingBrand } = nextProps.brandProducts.data[0];

      return currentBrand === pageBrand && incomingBrand === pageBrand;
    }
    return true;
  }

  onPressLeft() {
    if (this.state.loading) return;
    Navigation.pop(this.props.componentId);
  }

  async onEndReached() {
    const { dispatch, brandProducts } = this.props;
    const { paginating, loading } = this.state;
    if (brandProducts.length < MINIMUM_TO_PAGINATE || loading || paginating)
      return;
    const { brandsPaginator } = this.state;

    await this.setState({ paginating: true });

    try {
      await dispatch(
        brandsPaginator.appendNextPage(brandProducts.data, {
          subcategories: this.props.filters.filteredSubCategories,
          brands: this.state.filteredBrands,
          sizes: this.props.filters.filteredSizes,
          price_floor: this.props.filters.priceFloor,
          price_ceiling: this.props.filters.priceCeiling,
          availability: this.props.filters.availability,
        }),
      );
    } catch (err) {
      reportError(err);
    }
    await this.setState({ paginating: false });
  }

  onScroll(event) {
    const offset = event.nativeEvent.contentOffset.y;
    const diff = offset - this.scrollAnim;

    if (diff > 0 && Math.abs(diff) > 0) {
      if (this.state.isDown === true) {
        if (offset < 300) {
          return;
        }

        this.setState({ isDown: false });
        this.animateFeed(NAV_TOP_MAX);
      }
    } else if (Math.abs(diff) > 0) {
      if (this.state.isDown === false) {
        this.setState({ isDown: true });
        this.animateFeed(NAV_TOP_MIN);
      }
    }

    this.scrollAnim = offset;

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

  async onRefresh() {
    if (this.state.refreshing) return;
    this.setState({ refreshing: true });
    await this.refreshData();
    this.setState({ refreshing: false });
  }

  async refreshData() {
    const { dispatch } = this.props;
    const { brandsPaginator, sortString } = this.state;

    this.setState({ loading: true });
    try {
      await dispatch(
        brandsPaginator.reset({
          subcategories: this.props.filters.filteredSubCategories,
          brands: this.state.filteredBrands,
          sizes: this.props.filters.filteredSizes,
          sort_string: sortString,
          price_floor: this.props.filters.priceFloor,
          price_ceiling: this.props.filters.priceCeiling,
          availability: this.props.filters.availability,
        }),
      );
      this.setState({ loading: false });
    } catch (err) {
      reportError(err);
      this.setState({ loading: false });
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

  showSortingModal() {
    this.setState({ sortingModalVisible: true });
  }

  animateFeed(navTopOffset) {
    Animated.parallel([
      Animated.timing(this.navTopOffset, {
        toValue: navTopOffset,
      }),
    ]).start();
  }

  clampedScrollInit() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      {
        listener: event => this.onScroll(event),
      },
    );
  }

  renderList() {
    if (this.state.loading) {
      return (
        <View style={styles.loaderContainer}>
          <SpinningCircleLoader isDark />
        </View>
      );
    }

    const { brandProducts } = this.props;

    const listTopOffset = this.scrollY.interpolate({
      inputRange: [MIN_OFF_SET, MIN_SCROLLED_DISTANCE],
      outputRange: [MAX_OFF_SET, MIN_OFF_SET],
      extrapolate: 'clamp',
    });

    return (
      <BlurredCardList
        keyExtractor="BrandScreenFeed"
        cardsIsOffset={false}
        data={brandProducts.data}
        onEndReached={this.onEndReached}
        onScroll={this.clampedScrollInit()}
        marginTop={SCROLL_TOP_MARGIN}
        topOffset={listTopOffset}
        refreshing={this.state.refreshing}
        onRefresh={this.onRefresh}
        paginating={this.state.paginating}
        componentId={this.props.componentId}
        noResultsText="No products found. Please try refreshing."
        loading={this.state.loading}
        noContentMarginTop={NO_CONTENT_MARGIN_TOP}
      />
    );
  }

  render() {
    const { name } = this.props.item;

    return (
      <View style={styles.container}>
        <ClearHeader topOffset={this.navTopOffset}>
          <CustomNavBar
            top={0}
            title=""
            isHeaderLogo
            leftImage={Images.backArrowIcon}
            onPressLeft={this.onPressLeft}
          />

          <View style={[styles.detailsContainer, { marginTop: SORT_TOP }]}>
            <Text style={styles.title}>{name}</Text>
            <SortButton
              onPress={this.showSortingModal}
              filterText={`${this.state.brandsPaginator.count} Products`}
            />
          </View>
        </ClearHeader>
        {this.renderList()}
        <FilterManager
          applyFilter={this.refreshData}
          brandsIsVisible={false}
          categoriesIsVisible
          filterButtonIsVisible={this.state.filterButtonIsVisible}
        />
        <SortingModal
          modalVisibility={this.state.sortingModalVisible}
          closeModal={this.toggleSortingModal}
        />
      </View>
    );
  }
}

BrandScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  item: PropTypes.shape({
    logo: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
  }).isRequired,
  brandProducts: PropTypes.shape({
    data: PropTypes.arrayOf(
      PropTypes.shape({
        photos: PropTypes.arrayOf(PropTypes.string).isRequired,
        brand_id: PropTypes.number.isRequired,
      }).isRequired,
    ).isRequired,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
  filters: PropTypes.shape({
    filteredSubCategories: PropTypes.string,
    filteredBrands: PropTypes.string,
    filteredSizes: PropTypes.string,
    availability: PropTypes.string,
    priceFloor: PropTypes.string,
    priceCeiling: PropTypes.string,
  }).isRequired,
};

const mapStateToProps = state => ({
  brandProducts: state.inventory.products.brand,
  filters: state.filter.appliedFilters,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(BrandScreen);
