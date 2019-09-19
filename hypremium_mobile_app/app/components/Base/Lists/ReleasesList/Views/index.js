import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import Carousel from 'react-native-snap-carousel';
import { Scaled } from '../../../../../themes';
import { triggerMediumHapticFeedback } from '../../../../../lib/utils/DeviceUtils';
import styles from './styles';

class ReleasesListView extends Component {
  render() {
    return (
      <View style={styles.container}>
        <Carousel
          layout="stack"
          data={this.props.releasesItems}
          renderItem={this.props.renderItem}
          inactiveSlideOpacity={1}
          inactiveSlideScale={1}
          sliderWidth={Scaled.screen.width}
          removeClippedSubviews={false}
          itemWidth={Scaled.screen.width * 1.4}
          onBeforeSnapToItem={triggerMediumHapticFeedback}
          contentContainerCustomStyle={styles.contentContainer}
        />
      </View>
    );
  }
}

ReleasesListView.propTypes = {
  renderItem: PropTypes.func.isRequired,
  releasesItems: PropTypes.arrayOf(
    PropTypes.shape({
      images: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      id: PropTypes.number.isRequired,
    }),
  ).isRequired,
};

ReleasesListView.defaultProps = {
  releasesItems: [],
};

export default ReleasesListView;
