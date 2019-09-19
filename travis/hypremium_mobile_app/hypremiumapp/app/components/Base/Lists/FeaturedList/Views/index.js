import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import Carousel from 'react-native-snap-carousel';
import { Scaled } from '../../../../../themes';
import { triggerMediumHapticFeedback } from '../../../../../lib/utils/DeviceUtils';
import styles from './styles';

class FeaturedListView extends PureComponent {
  render() {
    return (
      <Carousel
        data={this.props.featuredItems}
        inactiveSlideOpacity={1}
        inactiveSlideScale={1}
        renderItem={this.props.renderItem}
        keyExtractor={this.props.keyExtractor}
        sliderWidth={Scaled.screen.width}
        itemWidth={Scaled.screen.width * 0.81}
        containerCustomStyle={styles.contentContainer}
        removeClippedSubviews={false}
        onSnapToItem={triggerMediumHapticFeedback}
      />
    );
  }
}

FeaturedListView.propTypes = {
  renderItem: PropTypes.func.isRequired,
  featuredItems: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      images: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      background_image: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  keyExtractor: PropTypes.func.isRequired,
};

export default FeaturedListView;
