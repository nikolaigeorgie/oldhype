import React, { Component } from 'react';
import { Animated, ScrollView, View, RefreshControl } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import BlurredCardList from '../../Base/Lists/BlurredCardList';
import { reportError } from '../../../redux/Errors/actions';
import { Scaled } from '../../../themes';
import { createRecentProductsPaginator } from '../../../redux/Inventory/Products/actions';
import ReleasesList from '../../Base/Lists/ReleasesList';
import NewProductsList from '../../Base/Lists/NewProductsList';
import HeaderWithRightComponent from '../../Base/Views/HeaderWithRightComponent';
import Divider from '../../Base/Views/Divider';

const paginator = createRecentProductsPaginator();
const PAGINATION_DELAY = 300;
const BOTTOM_CONTENT_INSET = ifIphoneX(240) || 220;
const MIN_TOP = 0;
const { height } = Scaled.screen;
const MAX_TOP = ifIphoneX(height * 0.19) || height * 0.21;
const MIN_INPUT = 0;
const MAX_INPUT = 100;
const NO_RESULTS_TOP_PADDING = 400;
const keyExtractor = item => `ReleasesList.${item.id}`;

class RecentProductsFeed extends Component {
  constructor(props) {
    super(props);
    this.state = {
      paginating: false,
      isMounted: false,
    };
    this.scrollY = new Animated.Value(0);
    this.clampedScrollInit = this.clampedScrollInit.bind(this);
  }

  componentDidMount() {
    setTimeout(() => {
      this.setState({ isMounted: true });
    }, 1000);
  }

  shouldComponentUpdate(nextProps) {
    if (!this.state.isMounted) {
      return true;
    }
    return nextProps.currentIndex === this.props.index;
  }

  onScroll(event) {
    this.props.onScroll(event);

    const { height } = event.nativeEvent.contentSize;
    const offset = event.nativeEvent.contentOffset.y;
    if (Scaled.screen.height + offset >= height) {
      this.fetchMoreData();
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

  async fetchMoreData() {
    const { dispatch } = this.props;
    if (this.state.paginating) return;
    await this.setState({ paginating: true });
    try {
      await dispatch(paginator.appendNextPage(this.props.recentProducts, {}));
      setTimeout(() => {
        this.setState({ paginating: false });
      }, PAGINATION_DELAY);
    } catch (err) {
      dispatch(reportError(err));
      this.setState({ paginating: false });
    }
  }

  render() {
    const listTop = this.scrollY.interpolate({
      inputRange: [MIN_INPUT, MAX_INPUT],
      outputRange: [MAX_TOP, MIN_TOP],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View style={{ flex: 1, top: listTop }}>
        <ScrollView
          style={{ flex: 1 }}
          scrollToTop={false}
          ref={this.registerScrollRef}
          onScrollBeginDrag={this.recordStartPosition}
          onScroll={this.clampedScrollInit()}
          onScrollEndDrag={this.recordDistanceScrolled}
          onMomentumScrollEnd={this.recordDistanceScrolled}
          contentInset={{ bottom: ifIphoneX(210) || 150 }}
          scrollEventThrottle={15}
          refreshControl={
            <RefreshControl
              refreshing={this.props.refreshing}
              onRefresh={this.props.onRefresh}
              tintColor="black"
            />
          }
          keyExtractor={keyExtractor}
        >
          <ReleasesList />
          <NewProductsList />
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
            contentInset={{ bottom: BOTTOM_CONTENT_INSET }}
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
  refreshing: PropTypes.bool.isRequired,
  onRefresh: PropTypes.func.isRequired,
};

RecentProductsFeed.defaultProps = {
  loading: false,
};

const mapStateToProps = state => ({
  recentProducts: state.inventory.products.recent.data,
  gridView: state.styles.gridButtonData.recentTabGrid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(RecentProductsFeed);
