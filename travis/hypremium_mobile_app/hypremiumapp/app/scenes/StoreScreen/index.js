import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Animated, View } from 'react-native';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import * as Animatable from 'react-native-animatable';
import BarController from '../../components/BarController';
import Fade from '../../components/Base/Fade';
import styles from './styles';
import { Scaled } from '../../themes';
import GridButton from '../../navigation/GridButton';
import { animateProductFeed } from '../../redux/Styles/actions';
import { createMainProductsPaginator } from '../../redux/Inventory/Products/actions';
import { reportError } from '../../redux/Errors/actions';

const TAB_BAR_BOTTOM_MIN = 0;
const TAB_BAR_BOTTOM_MAX = -130;

const NAV_BAR_TOP_MIN = Scaled.navBarOffset;
const NAV_BAR_TOP_MAX = ifIphoneX(-10) || -Scaled.screen.width * 0.1;

const mainProductsPaginator = createMainProductsPaginator();

const ANIMATION_IN_DELAY = 0;
const PAGINATION_DELAY = 300;

const PRICE_MAX_CEILING = 10000;
const PRICE_MIN_FLOOR = 20;

class StoreScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      index: 0,
      filteredSubCategories: '',
      filteredBrands: '',
      filteredSizes: '',
      priceFloor: PRICE_MIN_FLOOR,
      priceCeiling: PRICE_MAX_CEILING,
      refreshing: false,
      paginating: false,
      navBarTop: new Animated.Value(NAV_BAR_TOP_MIN),
    };
    this.scrollAnim = new Animated.Value(0);
    this.refreshData = this.refreshData.bind(this);
    this.fetchMainProducts = this.fetchMainProducts.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.onScroll = this.onScroll.bind(this);
    this.renderNavRightButton = this.renderNavRightButton.bind(this);
    this.renderBarControllerRef = this.renderBarControllerRef.bind(this);
    this.applyFilter = this.applyFilter.bind(this);
  }

  async componentDidMount() {
    setTimeout(() => {
      if (!this.barController || !this.navBar) return;
      this.barController.fadeInUp();
    }, ANIMATION_IN_DELAY);
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.navBarTop !== prevState.navBarTop) {
      Animated.timing(prevState.navBarTop, {
        toValue: nextProps.navBarTop,
        useAnimatedDriver: true,
      }).start();
    }
    return null;
  }

  onScroll(e) {
    if (this.state.loading) return;
    const offset = e.nativeEvent.contentOffset.y;
    const diff = offset - this.scrollAnim;
    const { dispatch } = this.props;

    if (diff > 0 && Math.abs(diff) > 0) {
      if (this.props.isDown === true) {
        if (offset < 30) {
          return;
        }
        const isDown = false;
        dispatch(
          animateProductFeed(TAB_BAR_BOTTOM_MAX, NAV_BAR_TOP_MAX, isDown),
        );
      }
    } else if (Math.abs(diff) > 0) {
      if (this.props.isDown === false) {
        const isDown = true;
        dispatch(
          animateProductFeed(TAB_BAR_BOTTOM_MIN, NAV_BAR_TOP_MIN, isDown),
        );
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

  fadeBarButton() {
    return (
      <Fade visible={this.state.index === 1 && this.props.isDown} speed={300}>
        <GridButton />
      </Fade>
    );
  }

  async fetchMainProducts() {
    if (this.state.paginating || this.props.allProducts.length < 20) return;
    await this.setState({ paginating: true });
    const { dispatch } = this.props;
    const priceFloor =
      this.state.priceFloor === PRICE_MIN_FLOOR ? '' : this.state.priceFloor;
    const priceCeiling =
      this.state.priceCeiling === PRICE_MAX_CEILING
        ? ''
        : this.state.priceCeiling;
    try {
      await dispatch(
        mainProductsPaginator.appendNextPage(this.props.allProducts, {
          subcategories: this.state.filteredSubCategories,
          brands: this.state.filteredBrands,
          sizes: this.state.filteredSizes,
          availability: 'all',
          price_floor: priceFloor,
          price_ceiling: priceCeiling,
        }),
      );
      setTimeout(() => {
        this.setState({ paginating: false });
      }, PAGINATION_DELAY);
    } catch (err) {
      dispatch(reportError(err));
    }
  }

  async refreshData() {
    const { dispatch } = this.props;
    if (this.state.loading) return;
    this.setState({ loading: true });
    const priceFloor =
      this.state.priceFloor === PRICE_MIN_FLOOR ? '' : this.state.priceFloor;
    const priceCeiling =
      this.state.priceCeiling === PRICE_MAX_CEILING
        ? ''
        : this.state.priceCeiling;
    try {
      await dispatch(
        mainProductsPaginator.reset({
          subcategories: this.state.filteredSubCategories,
          brands: this.state.filteredBrands,
          sizes: this.state.filteredSizes,
          availability: 'all',
          price_floor: priceFloor,
          price_ceiling: priceCeiling,
        }),
      );

      // TODO make this functional for any other pagination if necessary on other tabs
      // await dispatch(
      //   popularPaginator.reset({
      //     sort_string: 'popular',
      //     availability: 'all',
      //   }),
      // );
      // await this.props.dispatch(
      //   recentPaginator.reset({
      //     availability: 'all',
      //   }),
      // );
      this.setState({ loading: false });
    } catch (err) {
      console.log(err);
      await dispatch(reportError(err));
      this.setState({ loading: false });
    }
  }

  applyFilter(filters) {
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

  renderNavRightButton(index) {
    this.setState({ index });
  }

  renderBarControllerRef(ref) {
    this.barController = ref;
  }

  renderFeedBar() {
    if (this.props.authenticated) {
      return (
        <Animatable.View
          ref={this.renderBarControllerRef}
          style={{ flex: 1, overflow: 'hidden' }}
          useAnimatedDriver
          removeClippedSubViews
        >
          <BarController
            currentIndex={this.state.index}
            arrayOfBarItems={['Browse', 'Popular', 'Releases']}
            loading={this.state.loading}
            renderNavRightButton={this.renderNavRightButton}
            onScroll={this.onScroll}
            fetchMainProducts={this.fetchMainProducts}
            applyFilter={this.applyFilter}
            refreshing={this.state.refreshing}
            navBarTop={this.state.navBarTop}
            onRefresh={this.onRefresh}
            fadeBarButton={this.fadeBarButton()}
          />
        </Animatable.View>
      );
    }

    return (
      <Animatable.View
        ref={this.renderBarControllerRef}
        style={styles.barControllerContainer}
        useNativeDriver
      >
        <BarController
          currentIndex={0}
          navBarTop={this.state.navBarTop}
          arrayOfBarItems={['Catalogue']}
          fetchMainProducts={this.fetchMainProducts}
          fadeBarButton={this.fadeBarButton()}
        />
      </Animatable.View>
    );
  }

  render() {
    return (
      <View testID="storeScreen" style={styles.container}>
        <View style={styles.feedContainer}>{this.renderFeedBar()}</View>
      </View>
    );
  }
}

StoreScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  authenticated: PropTypes.bool.isRequired,
  allProducts: PropTypes.arrayOf(
    PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string),
    }).isRequired,
  ).isRequired,
  isDown: PropTypes.bool.isRequired,
};

const mapStateToProps = state => ({
  username: state.user.data.username,
  email: state.user.data.email,
  shopAllTabGrid: state.styles.gridButtonData.shopAllTabGrid,
  popularTabGrid: state.styles.gridButtonData.popularTabGrid,
  recentTabGrid: state.styles.gridButtonData.recentTabGrid,
  isDown: state.styles.isDown,
  authenticated: state.core.authenticated,
  allProducts: state.inventory.products.main.data,
  navBarTop: state.styles.navBarTop,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(StoreScreen);
