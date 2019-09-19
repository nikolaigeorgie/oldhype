import React, { PureComponent } from 'react';
import { View, Text, Animated } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import CustomNavBar from '../../components/Base/NavBars/CustomNavBar';
import BrandFilterManager from './BrandFilterManager';
import { Images, Scaled } from '../../themes';
import styles from './styles';
import BlurredCardList from '../../components/Base/Lists/BlurredCardList';
import SortButton from '../../components/Base/Buttons/SortButton';
import SortingModal from '../../components/Base/Modals/SortingModal';
import { reportError } from '../../redux/Errors/actions';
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
const PRICE_MAX_CEILING = 10000;
const PRICE_MIN_FLOOR = 20;
const NO_CONTENT_MARGIN_TOP = Scaled.screen.width / 2.7;
const REFRESH_DATA_DELAY = 500;

class BrandScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      sortingModalVisible: false,
      filteredSubCategories: '',
      filteredBrands: `${this.props.item.id}`,
      filteredSizes: '',
      sortString: '',
      priceFloor: PRICE_MIN_FLOOR,
      priceCeiling: PRICE_MAX_CEILING,
      loading: true,
      isDown: true,
      refreshing: false,
      brandsPaginator: createBrandsProductPaginator(),
    };

    this.navTopOffset = new Animated.Value(NAV_TOP_MIN);
    this.scrollY = new Animated.Value(0);
    this.refreshData = this.refreshData.bind(this);
    this.toggleSortingModal = this.toggleSortingModal.bind(this);
    this.onEndReached = this.onEndReached.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.onScroll = this.onScroll.bind(this);
    this.applyFilter = this.applyFilter.bind(this);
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
    NavigationActions.pop();
  }

  async onEndReached() {
    const { dispatch, brandProducts } = this.props;
    if (brandProducts.length < 20) return;
    const {
      brandsPaginator,
      filteredBrands,
      filteredSubCategories,
      filteredSizes,
    } = this.state;
    const priceFloor =
      this.state.priceFloor === PRICE_MIN_FLOOR ? '' : this.state.priceFloor;
    const priceCeiling =
      this.state.priceCeiling === PRICE_MAX_CEILING
        ? ''
        : this.state.priceCeiling;

    try {
      await dispatch(
        brandsPaginator.appendNextPage(brandProducts.data, {
          subcategories: filteredSubCategories,
          brands: filteredBrands,
          sizes: filteredSizes,
          price_floor: priceFloor,
          price_ceiling: priceCeiling,
          availability: 'all',
        }),
      );
    } catch (err) {
      await dispatch(reportError(err));
    }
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
  }

  async onRefresh() {
    if (this.state.refreshing) return;
    this.setState({ refreshing: true });
    await this.refreshData();
    this.setState({ refreshing: false });
  }

  async refreshData() {
    const { dispatch } = this.props;
    const {
      brandsPaginator,
      sortString,
      filteredSubCategories,
      filteredBrands,
      filteredSizes,
    } = this.state;
    const priceFloor =
      this.state.priceFloor === PRICE_MIN_FLOOR ? '' : this.state.priceFloor;
    const priceCeiling =
      this.state.priceCeiling === PRICE_MAX_CEILING
        ? ''
        : this.state.priceCeiling;

    this.setState({ loading: true });
    try {
      await dispatch(
        brandsPaginator.reset({
          subcategories: filteredSubCategories,
          brands: filteredBrands,
          sizes: filteredSizes,
          sort_string: sortString,
          price_floor: priceFloor,
          price_ceiling: priceCeiling,
          availability: 'all',
        }),
      );
      this.setState({ loading: false });
    } catch (err) {
      await dispatch(reportError(err));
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

  applyFilter(filters) {
    const { filteredBrands } = this.state;

    this.setState(
      {
        filteredBrands,
        filteredSubCategories: filters.filter(
          item => item.key === 'category',
        )[0].value,
        filteredSizes: filters.filter(item => item.key === 'size')[0].value,
        priceFloor: filters.filter(item => item.key === 'price').values.min,
        priceCeiling: filters.filter(item => item.key === 'price').values.max,
      },
      this.refreshData,
    );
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
            title="Hypremium."
            isHeaderLogo
            leftImage={Images.backArrowIcon}
            onPressLeft={this.onPressLeft}
            rightButton={
              <BrandFilterManager
                applyFilter={this.applyFilter}
                brandsIsVisible={false}
                categoriesIsVisible
              />
            }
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
};

const mapStateToProps = state => ({
  brandProducts: state.inventory.products.brand,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(BrandScreen);
