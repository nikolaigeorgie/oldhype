import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Image } from 'react-native';
import Carousel from 'react-native-snap-carousel';
import RulerItem from '../../ListItems/RulerItem';
import { Images, Scaled } from '../../../../themes';
import styles from './styles';

const sliderWidth = Scaled.screen.width / 1.2;
const itemWidth = Scaled.screen.height * 0.0800492;
const renderItem = (item, index, currentItem) => (
  <RulerItem
    key={`$CarouselItem{item.id}${index}`}
    item={item}
    index={index}
    currentItem={currentItem}
  />
);

class RotatingCarousel extends PureComponent {
  constructor(props) {
    super(props);
    const { data } = this.props;
    const currentIndex = parseInt(data.length / 2);
    this.state = {
      currentIndex,
      currentItem: data[currentIndex].size,
    };
    this.onSnapToItem = this.onSnapToItem.bind(this);
  }

  onSnapToItem(slideIndex) {
    const { data } = this.props;
    this.setState({ currentItem: data[slideIndex].size });
    this.props.onChangeData(data[slideIndex].size);
  }

  render() {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerText}>{this.props.headerText}</Text>
          <Text style={styles.sizeText}>{this.state.currentItem}</Text>
        </View>
        <View style={styles.carouselContainer}>
          <Image
            source={Images.GreenArrowDownIcon}
            resizeMode="contain"
            style={styles.indicator}
          />
          <Carousel
            data={this.props.data}
            renderItem={({ item, index }) => {
              return renderItem(item, index, this.state.currentItem);
            }}
            sliderWidth={sliderWidth}
            itemWidth={itemWidth}
            firstItem={this.state.currentIndex}
            swipeThreshold={0}
            enableMomentum
            inactiveSlideScale={0.8}
            inactiveSlideOpacity={0.5}
            onSnapToItem={this.onSnapToItem}
          />
        </View>
      </View>
    );
  }
}

RotatingCarousel.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    }),
  ).isRequired,
  headerText: PropTypes.string,
  onChangeData: PropTypes.func,
};

RotatingCarousel.defaultProps = {
  headerText: '',
  onChangeData: () => null,
};

export default RotatingCarousel;
