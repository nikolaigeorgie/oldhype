import React, { PureComponent } from 'react';
import { View } from 'react-native';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import PropTypes from 'prop-types';
import { Scaled } from '../../../../../themes';
import styles from './styles';

class ImageCarousalView extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <Carousel
          data={this.props.data}
          style={{ flex: 1 }}
          inactiveSlideOpacity={1}
          inactiveSlideScale={1}
          renderItem={this.props.renderItem}
          keyExtractor={this.props.keyExtractor}
          sliderWidth={Scaled.screen.width}
          itemWidth={Scaled.screen.width * 0.8205}
          containerCustomStyle={styles.containerCustomStyle}
          removeClippedSubviews={false}
          onSnapToItem={this.props.onSnapToItem}
        />
        <Pagination
          dotsLength={this.props.data.length}
          activeDotIndex={this.props.activeDotIndex}
          dotStyle={styles.activeDot}
          containerStyle={styles.pagination}
          inactiveDotStyle={styles.inActiveDot}
          inactiveDotOpacity={0.4}
          inactiveDotScale={0.6}
        />
      </View>
    );
  }
}

ImageCarousalView.propTypes = {
  renderItem: PropTypes.func.isRequired,
  keyExtractor: PropTypes.func.isRequired,
  data: PropTypes.arrayOf(PropTypes.string).isRequired,
  onSnapToItem: PropTypes.func.isRequired,
  activeDotIndex: PropTypes.number.isRequired,
};

export default ImageCarousalView;
