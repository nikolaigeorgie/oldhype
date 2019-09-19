import React, { Component } from 'react';
import { LayoutAnimation, Animated } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import AnimatedGridList from '../../Base/Lists/AnimatedGridList';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';
import { Scaled, Images } from '../../../themes';
import { springAnimation } from '../../../lib/utils/AnimationUtils';
import AnimatedPopularCard from '../../Base/ListItems/AnimatedPopularCard';
import NoContent from '../../Base/Views/NoContent';
import { refreshMainTab2 } from '../../../redux/store/bulk-loaders';
import SpinningCircleLoader from '../../Lottie/SpinningCircleLoader';
import { oneButtonAlert } from '../../../lib/utils/AlertUtils';

const LIST_ANIMATION_DELAY = 2000;

class PopularProductsFeed extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isMounted: false,
    };

    const { height } = Scaled.screen;

    this.MIN_INPUT = 0;
    this.MAX_INPUT = 100;
    this.MAX_TOP = ifIphoneX(height * 0.19) || height * 0.21;
    this.MIN_TOP = 0;

    this.opacity = new Animated.Value(0);
    this.scrollY = new Animated.Value(0);
    this.renderItem = this.renderItem.bind(this);
    this.clampedScrollInit = this.clampedScrollInit.bind(this);
    this.registerAnimatedRef = this.registerAnimatedRef.bind(this);
    this.setMountedState = this.setMountedState.bind(this);
  }

  componentDidMount() {
    setTimeout(this.setMountedState, LIST_ANIMATION_DELAY);
    this.refreshData();
  }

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

  async setMountedState() {
    this.setState({ isMounted: true });
  }

  async refreshData() {
    const { dispatch } = this.props;
    try {
      await dispatch(refreshMainTab2());
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
    }

    Animated.timing(this.opacity, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  }
  clampedScrollInit() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      {
        listener: event => {
          this.props.onScroll(event);
        },
      },
    );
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
        componentId={this.props.componentId}
      />
    ));
  }

  render() {
    const { isGridView, popularProducts } = this.props;
    const listTop = this.scrollY.interpolate({
      inputRange: [this.MIN_INPUT, this.MAX_INPUT],
      outputRange: [this.MAX_TOP, this.MIN_TOP],
      extrapolate: 'clamp',
    });

    if (!this.props.popularProducts.loaded) {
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
        <AnimatedGridList
          isPopularPage
          data={popularProducts.data}
          dataLength={popularProducts.data.length}
          ref={this.registerAnimatedRef}
          isVisible={this.props.currentIndex === this.props.index}
          isGridView={isGridView}
          onScroll={this.clampedScrollInit()}
          centerContent={!isGridView ? false : true}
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
  popularProducts: PropTypes.shape({
    loaded: PropTypes.bool,
    data: PropTypes.arrayOf(
      PropTypes.shape({
        brand_id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
      }).isRequired,
    ),
  }),

  onScroll: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
};

PopularProductsFeed.defaultProps = {
  popularProducts: { data: [], loaded: false },
};

const mapStateToProps = state => ({
  popularProducts: state.inventory.products.popular,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(PopularProductsFeed);
