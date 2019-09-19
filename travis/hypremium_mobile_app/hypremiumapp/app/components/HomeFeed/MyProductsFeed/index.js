import React, { Component } from 'react';
import { Animated, RefreshControl, ScrollView } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import BestDealsList from '../../Base/Lists/BestDealsList';
import BrandCardList from '../../Base/Lists/BrandCardList';
import TrendingList from '../../Base/Lists/TrendingList';
import FeaturedList from '../../Base/Lists/FeaturedList';
import HighestOffersList from '../../Base/Lists/HighestOffersList';
import CategoriesHorizontalList from '../../Base/Lists/CategoriesHorizontalList';
import BlurredCardList from '../../Base/Lists/BlurredCardList';
import MyProductsFilterManager from './MyProductsFilterManager';
import { animateHomeScroll } from '../../../redux/Styles/actions';
import { scrollTracker } from '../../../lib/GoogleAnalytics';
import { Scaled } from '../../../themes';
import HeaderWithRightComponent from '../../Base/Views/HeaderWithRightComponent';
import Divider from '../../Base/Views/Divider';

const MIN_INPUT = 0;
const MAX_INPUT = 150;
const { height, width } = Scaled.screen;
const MAX_TOP = ifIphoneX(height * 0.19) || height * 0.21;
const MIN_TOP = 0;
const NO_CONTENT_MARGIN_TOP = width / 2.7;

class MyProductsFeed extends Component {
  constructor(props) {
    super(props);
    this.state = {
      shopAllList: true,
      filterShadowIsVisible: false,
      isMounted: false,
      animationPlaying: false,
    };
    this.filterButtonShadow = new Animated.Value(0);
    this.filterTop = new Animated.Value(10);
    this.scrollY = new Animated.Value(0);
    this.recordDistanceScrolled = this.recordDistanceScrolled.bind(this);
    this.recordStartPosition = this.recordStartPosition.bind(this);
    this.clampedScrollInit = this.clampedScrollInit.bind(this);
    this.registerScrollRef = this.registerScrollRef.bind(this);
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

  onScroll(event) {
    this.animateFilterButton(event);
    this.props.onScroll(event);
    const offset = event.nativeEvent.contentOffset.y;

    if (offset > 50) {
      if (this.state.shopAllList) {
        this.setState({ shopAllList: false });
        if (!this.shopAllList) return;
        this.shopAllList.fadeInUp();
      }
    }

    const { height } = event.nativeEvent.contentSize;
    if (Scaled.screen.height + offset >= height) {
      this.props.fetchMainProducts();
    }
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

  recordStartPosition(e) {
    const pos = e.nativeEvent.contentOffset.y;
    scrollTracker.startPosition = pos;
  }

  recordDistanceScrolled(e) {
    const endpoint = e.nativeEvent.contentOffset.y;
    scrollTracker.recordDistanceTraveled(endpoint);
  }

  animateFilterButton(e) {
    if (e.nativeEvent.contentOffset.y > 580) {
      if (this.state.filterShadowIsVisible) {
        return;
      }
      Animated.parallel([
        Animated.timing(this.filterButtonShadow, {
          toValue: 0.2,
          useAnimatedDriver: true,
        }),
        Animated.timing(this.filterTop, {
          toValue: 55,
          useAnimatedDriver: true,
        }),
      ]).start(() => this.setState({ filterShadowIsVisible: true }));
    } else if (e.nativeEvent.contentOffset.y < 680) {
      if (!this.state.filterShadowIsVisible) {
        return;
      }
      Animated.parallel([
        Animated.timing(this.filterButtonShadow, {
          toValue: 0,
          useAnimatedDriver: true,
        }),
        Animated.timing(this.filterTop, {
          toValue: 10,
          useAnimatedDriver: true,
        }),
      ]).start(() => this.setState({ filterShadowIsVisible: false }));
    }
  }

  registerScrollRef(ref) {
    this.scrollView = ref;
  }

  render() {
    const listTop = this.scrollY.interpolate({
      inputRange: [MIN_INPUT, MAX_INPUT],
      outputRange: [MAX_TOP, MIN_TOP],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View
        style={{ flex: 1, top: listTop, overflow: 'hidden' }}
        removeClippedSubViews
      >
        <ScrollView
          removeClippedSubViews
          style={{ flex: 1, overflow: 'hidden' }}
          scrollsToTop={false}
          scrollToTop={false}
          ref={this.registerScrollRef}
          onScrollBeginDrag={this.recordStartPosition}
          onScroll={this.clampedScrollInit()}
          onScrollEndDrag={this.recordDistanceScrolled}
          onMomentumScrollEnd={this.recordDistanceScrolled}
          contentInset={{ bottom: ifIphoneX(210) || 150 }}
          scrollEventThrottle={15}
          contentContainerStyle={{ overflow: 'hidden' }}
          refreshControl={
            <RefreshControl
              refreshing={this.props.refreshing}
              onRefresh={this.props.onRefresh}
              tintColor="black"
            />
          }
        >
          <FeaturedList />
          <BrandCardList />
          <TrendingList />
          <BestDealsList />
          <HighestOffersList />
          <CategoriesHorizontalList />
          <Divider />
          <HeaderWithRightComponent
            text="Shop All"
            customRightComponent={
              <MyProductsFilterManager
                applyFilter={this.props.applyFilter}
                brandsIsVisible
                categoriesIsVisible
              />
            }
          />
          <BlurredCardList
            cardsIsOffset={false}
            keyExtractor="MyProductsFeed"
            data={this.props.allProducts}
            scrollEnabled={false}
            loading={this.props.loading}
            noResultsText="No products found. Please try refreshing."
            noContentMarginTop={NO_CONTENT_MARGIN_TOP}
            showHeaderWithFilter
            marginTop={Scaled.screen.width * 0.055}
          />
        </ScrollView>
      </Animated.View>
    );
  }
}

MyProductsFeed.propTypes = {
  loading: PropTypes.bool.isRequired,
  dispatch: PropTypes.func,
  isHomeScrolledToTop: PropTypes.bool.isRequired,
  onScroll: PropTypes.func.isRequired,
  allProducts: PropTypes.arrayOf(
    PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string).isRequired,
    }),
  ).isRequired,
  fetchMainProducts: PropTypes.func.isRequired,
  applyFilter: PropTypes.func.isRequired,
  currentIndex: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
  refreshing: PropTypes.bool.isRequired,
  onRefresh: PropTypes.func.isRequired,
};

MyProductsFeed.defaultProps = {
  dispatch: () => null,
};

const mapStateToProps = state => ({
  isHomeScrolledToTop: state.styles.isHomeScrolledToTop,
  allProducts: state.inventory.products.main.data,
  currentTabBarItem: state.styles.currentTabBarItem,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(MyProductsFeed);
