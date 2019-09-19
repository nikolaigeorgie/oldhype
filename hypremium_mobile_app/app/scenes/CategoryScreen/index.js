import React, { Component } from 'react';
import { View, Text, Animated } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Navigation } from 'react-native-navigation';
import CustomNavBar from '../../components/Base/NavBars/CustomNavBar';
import FilterManager from '../../components/FilterManager';
import { Images, Scaled } from '../../themes';
import styles from './styles';
import BlurredCardList from '../../components/Base/Lists/BlurredCardList';
import SubCategoriesList from '../../components/Base/Lists/SubCategoriesList';
import { createCategoryProductPaginator } from '../../redux/Inventory/Products/actions';
import { reportError } from '../../lib/utils/ErrorHandling/ErrorHandling';
import ClearHeader from '../../components/ClearHeader';
import SpinningCircleLoader from '../../components/Lottie/SpinningCircleLoader';

const NAV_TOP_MIN = ifIphoneX(50) || 30;
const NAV_TOP_MAX = -25;

const SCROLL_TOP_MARGIN = 20;
const NO_RESULTS_TOP_PADDING = 300;
const MIN_OFF_SET = 0;
const CALCULATED_DIMENSIONS = Scaled.screen.height - Scaled.screen.width;
const PULL_TO_REFRESH_TOP_OFFSET =
  ifIphoneX(Scaled.screen.width * 0.46) || CALCULATED_DIMENSIONS * 0.44 + 50;
const MIN_SCROLLED_DISTANCE = Scaled.screen.width * 0.5;
const NO_CONTENT_MARGIN_TOP = Scaled.screen.width / 2.7;
const REFRESH_DATA_DELAY = 500;

const filterSubcategory = async (filteredSubCategories, id) => {
  if (filteredSubCategories.includes(id)) {
    return filteredSubCategories.replace(`+${id}`, '');
  }
  return `${filteredSubCategories}+${id}`;
};

class CategoryScreen extends Component {
  constructor(props) {
    super(props);

    const subcategories = props.item.subcategories.map(item => item.id);
    const allSubcategories = subcategories.join('+');
    this.state = {
      allSubcategories,
      filteredSubCategories: '',
      loading: true,
      refreshing: false,
      categoryPaginator: createCategoryProductPaginator(),
      isDown: true,
      isMounted: false,
      paginating: false,
      // filter button
      filterButtonIsVisible: true,
    };

    this.navTopOffset = new Animated.Value(NAV_TOP_MIN);
    this.scrollY = new Animated.Value(0);
    this.prevScrollYPosition = 0;
    this.flatlist = { scrollToTop: () => {} };
    this.refreshData = this.refreshData.bind(this);
    this.onEndReached = this.onEndReached.bind(this);
    this.filterBySubcategory = this.filterBySubcategory.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.clampedScrollInit = this.clampedScrollInit.bind(this);
    this.onPressLeft = this.onPressLeft.bind(this);
  }

  componentDidMount() {
    setTimeout(this.refreshData, REFRESH_DATA_DELAY);
  }

  shouldComponentUpdate(nextProps) {
    if (this.props.categoryProducts.data.length > 0) {
      if (nextProps.categoryProducts.data.length === 0) return true;
      const { id: pageCategory } = this.props.item;
      const {
        category_id: currentCategory,
      } = this.props.categoryProducts.data[0].subcategory;
      const {
        category_id: incomingCategory,
      } = nextProps.categoryProducts.data[0].subcategory;

      return (
        currentCategory === pageCategory && incomingCategory === pageCategory
      );
    }
    return true;
  }

  onPressLeft() {
    if (this.state.loading) return;
    Navigation.pop(this.props.componentId);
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

  async onEndReached() {
    const { dispatch, categoryProducts } = this.props;
    const {
      paginating,
      loading,
      categoryPaginator,
      filteredSubCategories,
    } = this.state;

    if (categoryProducts.length < 20 || loading || paginating) return;
    await this.setState({ paginating: true });

    const subcategories = this.returnFilteredSubCategories(
      filteredSubCategories,
    );

    try {
      await dispatch(
        categoryPaginator.appendNextPage(categoryProducts.data, {
          subcategories,
          brands: this.props.filters.filteredBrands,
          sizes: this.props.filters.filteredSizes,
          price_floor: this.props.filters.priceFloor,
          price_ceiling: this.props.filters.priceCeiling,
          availability: this.props.filters.availability,
        }),
      );
    } catch (err) {
      dispatch(reportError(err));
    }
    this.setState({ paginating: false });
  }

  async onRefresh() {
    if (this.state.refreshing) return;
    this.setState({ refreshing: true });
    await this.refreshData();
    this.setState({ refreshing: false });
  }

  async refreshData() {
    const { dispatch } = this.props;
    const { categoryPaginator, filteredSubCategories } = this.state;

    const subcategories = this.returnFilteredSubCategories(
      filteredSubCategories,
    );

    this.setState({ loading: true });
    try {
      await dispatch(
        categoryPaginator.reset({
          subcategories,
          brands: this.props.filters.filteredBrands,
          sizes: this.props.filters.filteredSizes,
          price_floor: this.props.filters.priceFloor,
          price_ceiling: this.props.filters.priceCeiling,
          availability: this.props.filters.availability,
        }),
      );
      this.setState({ loading: false, isMounted: true });
    } catch (err) {
      dispatch(reportError(err));
      this.setState({ loading: false });
    }
  }

  returnFilteredSubCategories(filteredSubCategories) {
    if (filteredSubCategories === '') {
      return this.state.allSubcategories;
    }
    return filteredSubCategories;
  }

  clampedScrollInit() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      {
        listener: event => this.onScroll(event),
      },
    );
  }

  animateFeed(navTopOffset) {
    Animated.timing(this.navTopOffset, {
      toValue: navTopOffset,
    }).start();
  }

  async filterBySubcategory(id) {
    const { filteredSubCategories } = this.state;
    if (!this.flatlist) return;
    this.flatlist.scrollToTop();
    const categories = await filterSubcategory(filteredSubCategories, id);
    this.setState({ filteredSubCategories: categories }, this.refreshData);
  }

  renderProducts() {
    if (!this.state.isMounted) {
      return (
        <View style={styles.loaderContainer}>
          <SpinningCircleLoader isDark />
        </View>
      );
    }

    const { categoryProducts } = this.props;
    const listTopOffset = this.scrollY.interpolate({
      inputRange: [MIN_OFF_SET, MIN_SCROLLED_DISTANCE],
      outputRange: [PULL_TO_REFRESH_TOP_OFFSET, MIN_OFF_SET],
      extrapolate: 'clamp',
    });

    return (
      <BlurredCardList
        ref={ref => {
          this.flatlist = ref;
        }}
        keyExtractor="CategoryScreenFeed"
        cardsIsOffset={false}
        loading={this.state.loading}
        data={categoryProducts.data}
        onEndReached={this.onEndReached}
        onScroll={this.clampedScrollInit()}
        marginTop={SCROLL_TOP_MARGIN}
        paginating={this.state.paginating}
        componentId={this.props.componentId}
        topOffset={listTopOffset}
        onRefresh={this.onRefresh}
        refreshing={this.state.refreshing}
        noResultsText="No products found. Please try refreshing."
        noResultsTopPadding={NO_RESULTS_TOP_PADDING}
        pullToRefreshTopOffset={PULL_TO_REFRESH_TOP_OFFSET}
        noContentMarginTop={NO_CONTENT_MARGIN_TOP}
      />
    );
  }

  render() {
    const { subcategories, name } = this.props.item;

    return (
      <View style={styles.container}>
        <ClearHeader topOffset={this.navTopOffset}>
          <CustomNavBar
            title=""
            isHeaderLogo
            top={0}
            leftImage={Images.backArrowIcon}
            onPressLeft={this.onPressLeft}
          />
          <Text style={styles.title}>{name}</Text>
          <SubCategoriesList
            data={subcategories}
            onPress={this.filterBySubcategory}
          />
        </ClearHeader>
        {this.renderProducts()}
        <FilterManager
          applyFilter={this.refreshData}
          brandsIsVisible
          categoriesIsVisible={false}
          filterButtonIsVisible={this.state.filterButtonIsVisible}
        />
      </View>
    );
  }
}

CategoryScreen.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    subcategories: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    ).isRequired,
  }).isRequired,
  categoryProducts: PropTypes.shape({
    data: PropTypes.arrayOf(
      PropTypes.shape({
        photos: PropTypes.arrayOf(PropTypes.string).isRequired,
        subcategory: PropTypes.shape({
          category_id: PropTypes.number.isRequired,
        }),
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
  categoryProducts: state.inventory.products.category,
  filters: state.filter.appliedFilters,
});

export default connect(
  mapStateToProps,
  null,
)(CategoryScreen);
