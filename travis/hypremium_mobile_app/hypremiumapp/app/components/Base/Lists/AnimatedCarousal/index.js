import React, { PureComponent } from 'react';
import { Animated, LayoutAnimation, ScrollView } from 'react-native';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import AnimatedCarousalItem from '../../ListItems/AnimatedCarousalItem';
import styles from './styles';
import { springAnimation } from '../../../../lib/utils/AnimationUtils';

const ANALYTICS = 'Analytics';
const DRAFTS = 'Drafts';
const OFFERS = 'Offers';
const CENTER_CARD_INDEX = 10;
const LEFT_TRIGGER_INDEX = 4;
const RIGHT_TRIGGER_INDEX = 16;

const CARD = Array(...Array(18)).map((el, index) => ({
  centerOffset: index - 0.5,
}));

class AnimatedCarousal extends PureComponent {
  static navigateTo(screen) {
    switch (screen) {
      case ANALYTICS:
        NavigationActions.sellerAnalyticsScreen();
        break;
      case DRAFTS:
        NavigationActions.draftsScreen();
        break;
      case OFFERS:
        NavigationActions.offersScreen();
        break;
      default:
    }
  }

  constructor(props) {
    super(props);

    this.state = {
      data: props.data,
      trackedOffset: 0,
    };

    this.currentIndex = CENTER_CARD_INDEX;
    this.handleOnPress = this.handleOnPress.bind(this);
    this.renderCarousalItem = this.renderCarousalItem.bind(this);
    this.updateIndex = this.updateIndex.bind(this);
    this.scrollTriggered = this.scrollTriggered.bind(this);
    this.centerCarousel = this.centerCarousel.bind(this);
    this.storeRef = this.storeRef.bind(this);
  }

  componentDidMount() {
    this.centerCarousel();
  }

  componentWillUpdate() {
    LayoutAnimation.configureNext(springAnimation);
  }

  componentWillUnmount() {
    LayoutAnimation.configureNext(null);
  }

  scrollTriggered(e) {
    const { itemWidth } = this.props;
    const LEFT_EDGE = itemWidth * CARD[LEFT_TRIGGER_INDEX].centerOffset;
    const RIGHT_EDGE = itemWidth * CARD[RIGHT_TRIGGER_INDEX].centerOffset;
    const CURRENT_OFFSET = e.nativeEvent.contentOffset.x;

    if (CURRENT_OFFSET <= LEFT_EDGE || CURRENT_OFFSET >= RIGHT_EDGE) {
      this.centerCarousel();
    } else {
      this.updateIndex(CURRENT_OFFSET);
      this.setState({ trackedOffset: CURRENT_OFFSET });
    }
  }

  handleOnPress(title, index) {
    const { trackedOffset } = this.state;

    if (index === this.currentIndex) {
      AnimatedCarousal.navigateTo(title);
    }

    if (index < this.currentIndex) {
      const derivedXposition = trackedOffset - this.props.itemWidth;
      this.carousalRef.scrollTo({ x: derivedXposition, y: 0, animated: true });
    } else {
      const derivedXposition = trackedOffset + this.props.itemWidth;
      this.carousalRef.scrollTo({ x: derivedXposition, y: 0, animated: true });
    }
  }

  updateIndex(currentOffset) {
    const { itemWidth } = this.props;
    const halfOfItem = itemWidth / 2;
    let updatedIndex = this.currentIndex;

    CARD.forEach((card, index) => {
      if (
        currentOffset >= itemWidth * card.centerOffset - halfOfItem &&
        currentOffset <= itemWidth * card.centerOffset + halfOfItem
      ) {
        updatedIndex = index;
      }
    });

    if (updatedIndex !== this.currentIndex) {
      this.currentIndex = updatedIndex;
    }
  }

  centerCarousel() {
    const { itemWidth } = this.props;
    const centerPosition = itemWidth * CARD[CENTER_CARD_INDEX].centerOffset;
    this.setState({ trackedOffset: centerPosition });
    this.carousalRef.scrollTo({ x: centerPosition, y: 0, animated: false });
    this.updateIndex(centerPosition);
  }

  renderCarousalItem(item, index) {
    const { itemHeight: height, itemWidth: width } = this.props;
    return (
      <AnimatedCarousalItem
        key={index}
        index={index}
        currentIndex={this.currentIndex}
        title={item.title}
        height={height}
        width={width}
        handleOnPress={this.handleOnPress}
      />
    );
  }

  storeRef(ref) {
    this.carousalRef = ref;
  }

  render() {
    const { data } = this.state;
    const { width, height, itemWidth } = this.props;
    return (
      <ScrollView
        ref={this.storeRef}
        snapToInterval={itemWidth}
        onScroll={this.scrollTriggered}
        snapToAlignment="center"
        scrollEventThrottle={15}
        decelerationRate="fast"
        style={[styles.carousalScrollView, { width, height }]}
        removeClippedSubviews
        showsHorizontalScrollIndicator={false}
        automaticallyAdjustContentInsets={false}
        horizontal
        contentContainerStyle={[styles.carousalContainer, { height }]}
      >
        <Animated.View style={styles.carousalAnimatedView}>
          {data && data.map(this.renderCarousalItem)}
        </Animated.View>
      </ScrollView>
    );
  }
}

AnimatedCarousal.propTypes = {
  width: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  itemHeight: PropTypes.number.isRequired,
  itemWidth: PropTypes.number.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default AnimatedCarousal;
