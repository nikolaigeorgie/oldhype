import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Dimensions } from 'react-native';
import { Scaled } from '../../../../themes';
import Carousel from 'react-native-snap-carousel';
import StandardCarouselItem from '../../ListItems/StandardCarouselItem/index';
import styles from './styles';

const screenWidth = Dimensions.get('window').width;

const sliderWidth = screenWidth / 1.2;
const itemWidth = 75;

class StandardCarousel extends PureComponent {
  constructor(props) {
    super(props);

    if (props.initialValue) {
      const currentIndex = this.props.data
        .map(x => x.size)
        .indexOf(props.initialValue);

      this.state = {
        currentIndex,
        currentItem: props.initialValue,
      };
      return;
    }
    const currentIndex =
      props.data.length === 1 ? 0 : Math.round(props.data.length / 2);
    const currentItem = props.data[currentIndex].size;

    this.state = {
      currentIndex,
      currentItem,
    };

    this.onSnapToItem = this.onSnapToItem.bind(this);
  }

  onSnapToItem(slideIndex, data) {
    this.setState({ currentItem: data[slideIndex].size }, () => {
      this.props.onChangeData(data[slideIndex].size);
    });
  }

  renderItem(item, index, currentItem) {
    const specificItemWidth = this.props.data.length === 1 ? 95 : itemWidth;
    return (
      <StandardCarouselItem
        item={item}
        index={index}
        itemHeight={Scaled.screen.width * 0.1}
        itemWidth={specificItemWidth}
        currentItem={currentItem}
        isSingleItem={this.props.data.length === 1}
      />
    );
  }

  render() {
    return (
      <View style={styles.carouselContainer}>
        <Text style={styles.headerText}>Size</Text>
        <Carousel
          data={this.props.data}
          renderItem={({ item, index }) =>
            this.renderItem(item, index, this.state.currentItem)
          }
          sliderWidth={sliderWidth}
          loop
          itemWidth={itemWidth}
          firstItem={this.state.currentIndex}
          loopClonesPerSide={50}
          swipeThreshold={0}
          enableMomentum
          inactiveSlideScale={0.5}
          inactiveSlideOpacity={1}
          onSnapToItem={slideIndex =>
            this.onSnapToItem(slideIndex, this.props.data)
          }
        />
      </View>
    );
  }
}

StandardCarousel.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
        .isRequired,
    }),
  ).isRequired,
  onChangeData: PropTypes.func.isRequired,
  initialValue: PropTypes.string,
};

StandardCarousel.defaultProps = {
  initialValue: null,
};

export default StandardCarousel;
