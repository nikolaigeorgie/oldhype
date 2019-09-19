import React, { PureComponent } from 'react';
import { ScrollView, Animated, LayoutAnimation } from 'react-native';
import PropTypes from 'prop-types';
import RulerItem from '../../ListItems/RulerItem';
import { Scaled } from '../../../../themes';
import styles from './styles';
import { springAnimation } from '../../../../lib/utils/AnimationUtils';

const sliderWidth = Scaled.screen.width / 1.2;
const itemWidth = sliderWidth / 4;

class RulerCarousel extends PureComponent {
  constructor(props) {
    super(props);
    const { data } = props;
    const currentIndex = parseInt(data.length / 2);
    this.state = {
      currentIndex,
      initialCenter: true,
    };
    this.updateIndex = this.updateIndex.bind(this);
    this.renderRulerItems = this.renderRulerItems.bind(this);
    this.handleOnScroll = this.handleOnScroll.bind(this);
    this.store = this.store.bind(this);
    this.centerCarousel = this.centerCarousel.bind(this);
    this.changeCurrentItem = this.changeCurrentItem.bind(this);
    this.loopCarousel = this.loopCarousel.bind(this);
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

  centerCarousel() {
    const { data } = this.props;
    const centerIndexPos =
      (parseInt(data.length / 2) - 2) * itemWidth + itemWidth / 2;
    this.RulerCarousel.scrollTo({ x: centerIndexPos, y: 0, animated: false });
  }

  store(ref) {
    this.RulerCarousel = ref;
  }

  handleOnScroll(e) {
    if (this.state.initialCenter) {
      this.setState({ initialCenter: false });
      return;
    }
    const offset = e.nativeEvent.contentOffset.x - itemWidth / 2;
    const contentWidth = e.nativeEvent.contentSize.width;
    this.loopCarousel(offset, contentWidth);
  }

  loopCarousel(offset, contentWidth) {
    const { data } = this.props;
    const rightEdge = contentWidth - sliderWidth - itemWidth;
    const leftEdge = itemWidth;
    const currentSize = data[this.state.currentIndex].size;

    const indices = this.props.data.reduce((indexArr, el, i) => {
      if (el.size === currentSize && i !== this.state.currentIndex) {
        indexArr.push(i);
      }
      return indexArr;
    }, []);

    if (offset >= rightEdge) {
      const index = indices[0];
      const derivedXPosition = (index - 2) * itemWidth + itemWidth / 2;

      if (this.state.currentIndex === index) return;

      this.RulerCarousel.scrollTo({
        x: derivedXPosition,
        y: 0,
        animated: false,
      });
    }

    if (offset <= leftEdge) {
      const index = indices[0];

      if (index === this.state.currentIndex) return;

      const derivedXPosition = (index - 2) * itemWidth + itemWidth / 2;
      this.RulerCarousel.scrollTo({
        x: derivedXPosition,
        y: 0,
        animated: false,
      });
    }
    this.updateIndex(offset);
  }

  updateIndex(offset) {
    const actualIndex = Math.round(offset / itemWidth);
    let currentIndex = actualIndex + 2;
    if (currentIndex >= this.props.data.length) {
      currentIndex = Math.abs(currentIndex - this.props.data.length);
    }
    if (currentIndex === this.state.currentIndex) return;
    if (currentIndex < 0) {
      currentIndex = Math.abs(currentIndex);
    }
    this.setState({ currentIndex }, this.changeCurrentItem);
  }

  changeCurrentItem() {
    const newSize = this.props.data[this.state.currentIndex].size;
    this.props.update(newSize);
  }

  renderRulerItems(item, index) {
    return (
      <RulerItem
        key={index}
        item={item}
        index={index}
        itemHeight={50}
        currentItem={this.props.currentItem}
        itemWidth={itemWidth}
      />
    );
  }

  render() {
    const { data } = this.props;
    return (
      <ScrollView
        ref={this.store}
        style={styles.scrollView}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={15}
        horizontal
        contentContainerStyle={{ height: 50 }}
        onScroll={this.handleOnScroll}
      >
        <Animated.View style={styles.carouselWrapper}>
          {data.map(this.renderRulerItems)}
        </Animated.View>
      </ScrollView>
    );
  }
}

RulerCarousel.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    }),
  ).isRequired,
  update: PropTypes.func.isRequired,
  currentItem: PropTypes.string.isRequired,
};

export default RulerCarousel;
