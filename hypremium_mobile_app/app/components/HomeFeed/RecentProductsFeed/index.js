import React, { Component } from 'react';
import { Animated, ScrollView, View, RefreshControl } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import BlurredCardList from '../../Base/Lists/BlurredCardList';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';
import { Scaled } from '../../../themes';
import { createRecentProductsPaginator } from '../../../redux/Inventory/Products/actions';
import ReleasesList from '../../Base/Lists/ReleasesList';
import NewProductsList from '../../Base/Lists/NewProductsList';
import HeaderWithRightComponent from '../../Base/Views/HeaderWithRightComponent';
import Divider from '../../Base/Views/Divider';
import SpinningCircleLoader from '../../Lottie/SpinningCircleLoader';
import { fetchReleases } from '../../../redux/Inventory/Releases/actions';
import { oneButtonAlert } from '../../../lib/utils/AlertUtils';

const paginator = createRecentProductsPaginator();
const MIN_TOP = 0;
const { height } = Scaled.screen;
const MAX_TOP = ifIphoneX(height * 0.19) || height * 0.21;
const MIN_INPUT = 0;
const MAX_INPUT = 100;
const NO_RESULTS_TOP_PADDING = 400;
const CONTENT_INSET = ifIphoneX(height * 0.04) || height * 0.05;
const keyExtractor = item => `ReleasesList.${item.id}`;
const MINIMUM_TO_PAGINATE = 20;

class RecentProductsFeed extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isMounted: false,
      paginating: false,
      resultsLength: null,
      refreshing: false,
      intialSetupComplete: true,
    };
    this.opacity = new Animated.Value(0);
    this.scrollY = new Animated.Value(0);
    this.onRefresh = this.onRefresh.bind(this);
    this.clampedScrollInit = this.clampedScrollInit.bind(this);
    this.resetPagination = this.resetPagination.bind(this);
  }

  componentDidMount() {
    setTimeout(() => {
      this.setState({ isMounted: true });
    }, 1000);
    this.refreshData();
  }

  shouldComponentUpdate(nextProps) {
    if (!this.state.isMounted) {
      return true;
    }
    return nextProps.currentIndex === this.props.index;
  }

  onScroll(event) {
    this.props.onScroll(event);

    const { contentSize } = event.nativeEvent;
    const offset = event.nativeEvent.contentOffset.y;
    if (Scaled.screen.height + offset >= contentSize.height) {
      this.fetchMoreData();
    }
  }

  async onRefresh() {
    await this.setState({ refreshing: true });
    try {
      await this.resetPagination();
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
    }
    this.setState({ refreshing: false });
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

  async resetPagination() {
    await this.props.dispatch(
      paginator.reset({
        sort_string: 'latest_listing',
        sort_order: 'desc',
        availability: 'all',
      }),
    );
  }

  async fetchMoreData() {
    const { dispatch, recentProducts } = this.props;
    const { loading, paginating, resultsLength } = this.state;
    if (
      paginating ||
      loading ||
      recentProducts.length < MINIMUM_TO_PAGINATE ||
      resultsLength === 0
    )
      return;
    await this.setState({ paginating: true });
    try {
      const results = await dispatch(
        paginator.appendNextPage(recentProducts, {
          sort_string: 'latest_listing',
          sort_order: 'desc',
          availability: 'all',
        }),
      );
      await this.setState({ paginating: false, resultsLength: results.length });
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
      await this.setState({ paginating: false });
    }
  }

  async refreshData() {
    const { dispatch } = this.props;
    try {
      await Promise.all([dispatch(fetchReleases()), this.resetPagination()]);
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
    }
    await this.setState({ intialSetupComplete: false });
    Animated.timing(this.opacity, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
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
          transform: [{ translateY: listTop }],
          opacity: this.opacity,
        }}
      >
        <ScrollView
          style={{ flex: 1 }}
          scrollToTop={false}
          ref={this.registerScrollRef}
          onScrollBeginDrag={this.recordStartPosition}
          onScroll={this.clampedScrollInit()}
          onScrollEndDrag={this.recordDistanceScrolled}
          onMomentumScrollEnd={this.recordDistanceScrolled}
          contentInset={{ bottom: CONTENT_INSET }}
          scrollEventThrottle={15}
          refreshControl={
            <RefreshControl
              refreshing={this.state.refreshing}
              onRefresh={this.onRefresh}
              tintColor="black"
            />
          }
          keyExtractor={keyExtractor}
        >
          <ReleasesList componentId={this.props.componentId} />
          <NewProductsList componentId={this.props.componentId} />
          <Divider />
          <HeaderWithRightComponent
            text="Just Added"
            onPress={() => {}}
            customRightComponent={<View />}
          />
          <BlurredCardList
            cardsIsOffset={false}
            data={this.props.recentProducts}
            keyExtractor="RecentProductsFeed"
            scrollEnabled={false}
            marginTop={Scaled.screen.width * 0.055}
            loading={this.props.loading}
            noResultsText="No products found. Please try refreshing."
            noResultsTopPadding={NO_RESULTS_TOP_PADDING}
            paginating={this.state.paginating}
            componentId={this.props.componentId}
          />
        </ScrollView>
      </Animated.View>
    );
  }
}

RecentProductsFeed.propTypes = {
  recentProducts: PropTypes.arrayOf(
    PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string),
    }).isRequired,
  ).isRequired,
  loading: PropTypes.bool,
  onScroll: PropTypes.func.isRequired,
  dispatch: PropTypes.func.isRequired,
  currentIndex: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
};

RecentProductsFeed.defaultProps = {
  loading: false,
};

const mapStateToProps = state => ({
  recentProducts: state.inventory.products.recent.data,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(RecentProductsFeed);
