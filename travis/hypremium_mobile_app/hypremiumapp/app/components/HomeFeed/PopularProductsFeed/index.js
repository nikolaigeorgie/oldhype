import React, { Component } from 'react';
import { LayoutAnimation, Dimensions, Animated } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import AnimatedGridList from '../../Base/Lists/AnimatedGridList';
import { reportError } from '../../../redux/Errors/actions';
import { Scaled, Images } from '../../../themes';
import { springAnimation } from '../../../lib/utils/AnimationUtils';
import AnimatedPopularCard from '../../Base/ListItems/AnimatedPopularCard';
import NoContent from '../../Base/Views/NoContent';
import { ifIphoneX } from 'react-native-iphone-x-helper';

const LIST_ANIMATION_DELAY = 2000;

class PopularProductsFeed extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isFetching: false,
      isMounted: false,
    };

    const { height } = Scaled.screen;

    this.MIN_INPUT = 0;
    this.MAX_INPUT = 100;
    this.MAX_TOP = ifIphoneX(height * 0.19) || height * 0.21;
    this.MIN_TOP = 0;

    this.scrollY = new Animated.Value(0);
    this.renderItem = this.renderItem.bind(this);
    this.clampedScrollInit = this.clampedScrollInit.bind(this);
    this.onScroll = this.onScroll.bind(this);
    this.registerAnimatedRef = this.registerAnimatedRef.bind(this);
    this.setMountedState = this.setMountedState.bind(this);
  }

  componentDidMount() {
    setTimeout(this.setMountedState, LIST_ANIMATION_DELAY);
  }

  // TODO update this to not pop on presentation
  shouldComponentUpdate(nextProps) {
    if (!this.state.isMounted) {
      return true;
    }
    if (nextProps.currentIndex === this.props.index) {
      return true;
    }
    return false;
  }

  componentWillUpdate() {
    if (this.props.currentIndex === this.props.index) {
      return LayoutAnimation.configureNext(springAnimation);
    }
    return LayoutAnimation.configureNext(null);
  }

  componentWillUnmount() {
    return LayoutAnimation.configureNext(null);
  }

  onScroll(event) {
    this.props.onScroll(event);
    const windowHeight = Dimensions.get('window').height;
    const { height } = event.nativeEvent.contentSize;
    const offset = event.nativeEvent.contentOffset.y;
    if (windowHeight + offset >= height) {
      if (!this.state.isFetching) {
        // this.fetchMoreData();
      }
    }
  }

  setMountedState() {
    this.setState({ isMounted: true });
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
    this.setState({ isFetching: true });
    try {
      // await dispatch(paginator.appendNextPage(this.props.popularProducts));
      this.setState({ isFetching: false });
    } catch (err) {
      dispatch(reportError(err));
      this.setState({ isFetching: false });
    }
  }

  registerAnimatedRef(ref) {
    this.animatedGridList = ref;
  }

  renderItem(data, animatedValue) {
    return data.map((item, index) => (
      <AnimatedPopularCard
        product={item}
        navProps={this.props}
        index={index}
        key={`AnimatingSellCardIndex${index}`}
        isGridView={this.props.isGridView}
        animatedValue={animatedValue}
      />
    ));
  }

  render() {
    const { isGridView, refreshData, popularProducts, loading } = this.props;
    const listTop = this.scrollY.interpolate({
      inputRange: [this.MIN_INPUT, this.MAX_INPUT],
      outputRange: [this.MAX_TOP, this.MIN_TOP],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View style={{ flex: 1, top: listTop }}>
        <AnimatedGridList
          isPopularPage
          data={popularProducts}
          dataLength={popularProducts.length}
          ref={this.registerAnimatedRef}
          isVisible={this.props.currentIndex === this.props.index}
          isGridView={isGridView}
          onScroll={this.clampedScrollInit()}
          loading={loading}
          refreshData={refreshData}
          refreshing={this.props.refreshing}
          onRefresh={this.props.onRefresh}
          centerContent={isGridView ? true : false}
          isMounted={this.state.isMounted}
          renderItem={this.renderItem}
          decelerationRate={isGridView ? 1 : 0}
          contentInset={{ bottom: isGridView ? 100 : 0 }}
          emptyContainer={
            <NoContent
              noResultsText="No content available"
              image={Images.redXIcon}
            />
          }
        />
      </Animated.View>
    );
  }
}

PopularProductsFeed.propTypes = {
  currentIndex: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
  isGridView: PropTypes.bool.isRequired,
  popularProducts: PropTypes.arrayOf(
    PropTypes.shape({
      brand_id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
    }).isRequired,
  ),
  onScroll: PropTypes.func.isRequired,
  refreshData: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  refreshing: PropTypes.bool.isRequired,
  onRefresh: PropTypes.func.isRequired,
};

PopularProductsFeed.defaultProps = {
  popularProducts: [],
};

const mapStateToProps = state => ({
  popularProducts: state.inventory.products.popular.data,
  isGridView: state.styles.gridButtonData.popularTabGrid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(PopularProductsFeed);
