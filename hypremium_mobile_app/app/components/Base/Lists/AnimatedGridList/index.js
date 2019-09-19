import React, { PureComponent } from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  RefreshControl,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import { Scaled } from '../../../../themes';
import styles from './styles';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { loaderContainerHeight } from '../../../../themes/Styles';
import { triggerHapticFeedback } from '../../../../lib/utils/DeviceUtils';

const SCREEN_WIDTH = Scaled.screen.width;

const ADD_ITEM_PADDING_GRID = Scaled.screen.width * 0.07;
const ADD_ITEM_PADDING_GENERAL = Scaled.screen.width * 0.04;
const SCROLL_POSITION_RESET_TIMEOUT = 100;
const ITEM_WIDTH = Scaled.screen.width;

class AnimatedGridList extends PureComponent {
  constructor(props) {
    super(props);

    const currentIndex = 0;
    // get initial offset
    const initialOffset = currentIndex * SCREEN_WIDTH - 80;
    // create our scroll position tracking animated value
    const xOffset = new Animated.Value(initialOffset);
    // create our item width tracking animated value
    const itemWidthAnim = new Animated.Value(ITEM_WIDTH);
    // dividing scroll position by item width gives use index
    const animatedValue = Animated.divide(xOffset, itemWidthAnim);

    this.state = {
      gridViewPosition: { x: 0, y: 0 },
      generalPosition: { x: 0, y: 0 },
    };

    this.page = 0;
    this.animatedValue = animatedValue;
    this.xOffset = xOffset;
    this.setContentOffset = this.setContentOffset.bind(this);
    this.resetScroll = this.resetScroll.bind(this);
    this.registerScrollViewRef = this.registerScrollViewRef.bind(this);
    this.transitionToManualListings = this.transitionToManualListings.bind(
      this,
    );
  }

  componentWillReceiveProps(nextProps) {
    if (this.props.isGridView !== nextProps.isGridView) {
      if (this.props.isPopularPage) {
        this.animatePopularCardPositions(nextProps.isGridView);
      } else {
        this.animateListPositions(nextProps.isGridView);
      }
    }
    return null;
  }

  onScroll() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { x: this.xOffset } } }],
      {
        listener: event => {
          this.triggerHaptic(event);
          this.props.onScroll(event);
        },
        useNativeDriver: true,
      },
    );
  }

  setContentOffset(event) {
    const { x, y } = event.nativeEvent.contentOffset;
    if (this.props.isGridView) {
      this.setState({
        gridViewPosition: { x, y },
      });
    } else {
      this.setState({
        generalPosition: { x, y },
      });
    }
  }

  resetScrollPosition() {
    if (this.animatedGridList) {
      this.animatedGridList.getNode().scrollTo({ x: 0, y: 0 });
    }
  }

  triggerHaptic(event) {
    const offset = event.nativeEvent.contentOffset;
    if (offset) {
      const page = Math.round(offset.x / Scaled.screen.width);
      if (this.page !== page) {
        triggerHapticFeedback();
        this.page = page;
      }
    }
  }

  animateListPositions(isGridView) {
    setTimeout(() => {
      if (isGridView) {
        this.animatedGridList.getNode().scrollTo(this.state.gridViewPosition);
      } else {
        this.animatedGridList.getNode().scrollTo(this.state.generalPosition);
      }
    }, SCROLL_POSITION_RESET_TIMEOUT);
  }

  animatePopularCardPositions(isGridView) {
    setTimeout(() => {
      if (isGridView) {
        this.animatedGridList.getNode().scrollTo(this.state.gridViewPosition);
      } else {
        this.animatedGridList.getNode().scrollTo(this.state.generalPosition);
      }
    }, SCROLL_POSITION_RESET_TIMEOUT);
  }

  checkHorizontalStyle() {
    if (this.props.isPopularPage) {
      return this.props.isGridView
        ? styles.contentContainerStyle
        : styles.horizontalContentContainerStyle;
    } else if (this.props.isListingsSearchPage) {
      return [
        styles.horizontalContentContainerStyle,
        { overflow: this.props.isVisible ? 'hidden' : 'visible' },
      ];
    } else if (this.props.isFavoritesPage) {
      return [styles.contentContainerStyle, { marginTop: 40 }];
    }

    return styles.contentContainerStyle;
  }

  transitionToManualListings() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.NewListingManualScreen,
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  checkHorizontalDirection() {
    if (
      this.props.isPopularPage ||
      this.props.isListingsSearchPage ||
      this.props.isFeatured
    ) {
      return !this.props.isGridView;
    }
    return false;
  }

  renderActivityIndicator() {
    if (this.props.isMounted) {
      return this.props.loader;
    }
  }

  renderAddCustomItemText() {
    const { isGridView } = this.props;
    return (
      <TouchableOpacity
        style={[
          styles.itemDoesNotExistContainer,
          {
            marginVertical: isGridView
              ? ADD_ITEM_PADDING_GRID
              : ADD_ITEM_PADDING_GENERAL,
          },
        ]}
        onPress={this.transitionToManualListings}
      >
        <Text style={styles.itemDoesNotExistText}>
          <Text style={styles.itemDoesNotExistText}>
            Don&apos;t See The Item? Click
          </Text>
          <Text style={styles.itemDoesNotExistHereText}> Here</Text>
        </Text>
      </TouchableOpacity>
    );
  }

  renderNoResults() {
    if (
      this.props.dataLength === 0 &&
      !this.props.loading &&
      this.props.isMounted
    ) {
      return this.props.emptyContainer;
    }
    return <View />;
  }

  renderSnapToInterval() {
    if (this.props.isPopularPage || this.props.isListingsSearchPage) {
      if (!this.props.isGridView) {
        return ITEM_WIDTH;
      }
    }
    return 0;
  }

  resetScroll(event) {
    if (this.props.dataLength === 1) {
      this.resetScrollPosition();
    }
    this.setContentOffset(event);
  }

  registerScrollViewRef(ref) {
    this.animatedGridList = ref;
  }

  render() {
    return (
      <Animated.ScrollView
        style={[styles.scrollContainer, { top: this.props.scrollTop }]}
        ref={this.registerScrollViewRef}
        removeClippedSubViews
        showsHorizontalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        automaticallyAdjustContentInsets={false}
        horizontal={this.checkHorizontalDirection()}
        contentContainerStyle={[this.checkHorizontalStyle()]}
        onScroll={this.onScroll()}
        scrollEnabled={this.props.scrollEnabled}
        scrollEventThrottle={15}
        onMomentumScrollEnd={this.setContentOffset}
        onScrollEndDrag={this.resetScroll}
        scrollsToTop={false}
        decelerationRate={this.props.decelerationRate}
        snapToInterval={this.renderSnapToInterval()}
        snapToAlignment="center"
        contentInset={this.props.contentInset}
        refreshControl={
          <RefreshControl
            refreshing={this.props.refreshing}
            onRefresh={this.props.onRefresh}
            tintColor="black"
          />
        }
      >
        <Animated.View
          style={[
            styles.mainViewContainer,
            {
              flexDirection: this.props.isGridView ? 'row' : 'column',
              marginTop: this.props.marginTop,
              justifyContent: this.props.centerContent
                ? 'center'
                : 'flex-start',
            },
          ]}
        >
          {this.props.addNewItemView && this.renderAddCustomItemText()}
          {this.renderNoResults()}
          {this.props.loading && this.renderActivityIndicator()}
          {this.props.renderItem(this.props.data, this.animatedValue)}
        </Animated.View>
        {this.props.paginating && (
          <View
            style={[
              styles.loaderContainer,
              { height: loaderContainerHeight(this.props.isGridView) },
            ]}
          >
            <ActivityIndicator
              color="black"
              animating={this.props.paginating}
            />
          </View>
        )}
        {this.props.children}
      </Animated.ScrollView>
    );
  }
}

AnimatedGridList.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
    }).isRequired,
  ).isRequired,
  isGridView: PropTypes.bool,
  onScroll: PropTypes.func,
  marginTop: PropTypes.number,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  onRefresh: PropTypes.func,
  isMounted: PropTypes.bool.isRequired,
  loading: PropTypes.bool,
  refreshing: PropTypes.bool,
  isSearchResultsPage: PropTypes.bool,
  addNewItemView: PropTypes.bool,
  isPopularPage: PropTypes.bool,
  isFavoritesPage: PropTypes.bool,
  centerContent: PropTypes.bool,
  isListingsSearchPage: PropTypes.bool,
  renderItem: PropTypes.func.isRequired,
  decelerationRate: PropTypes.number,
  contentInset: PropTypes.shape({
    bottom: PropTypes.number,
    top: PropTypes.number,
    left: PropTypes.number,
    right: PropTypes.number,
  }),
  isVisible: PropTypes.bool,
  dataLength: PropTypes.number.isRequired,
  emptyContainer: PropTypes.element,
  loader: PropTypes.element,
  componentId: PropTypes.string,
  paginating: PropTypes.bool,
  scrollEnabled: PropTypes.bool,
  scrollTop: PropTypes.oneOfType([PropTypes.number, PropTypes.func]),
  isFeatured: PropTypes.bool,
};

AnimatedGridList.defaultProps = {
  isVisible: true,
  addNewItemView: false,
  isPopularPage: false,
  isFavoritesPage: false,
  centerContent: false,
  isSearchResultsPage: false,
  loading: false,
  isListingsSearchPage: false,
  refreshing: false,
  isGridView: false,
  marginTop: 0,
  onScroll: () => {},
  onRefresh: () => {},
  children: [],
  decelerationRate: 1,
  contentInset: { bottom: 0, top: 0, left: 0, right: 0 },
  emptyContainer: <View />,
  loader: <View />,
  paginating: false,
  componentId: '',
  scrollEnabled: true,
  scrollTop: 0,
  isFeatured: false,
};

export default AnimatedGridList;
