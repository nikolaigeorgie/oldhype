import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import ImageCarousalView from './ImageCarousalView';
import ImageCarousalCard from '../../ListItems/ImageCarousalCard';
import { triggerMediumHapticFeedback } from '../../../../lib/utils/DeviceUtils';

class ImageCarousal extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      activeDotIndex: 0,
    };
    this.renderItem = this.renderItem.bind(this);
    this.keyExtractor = this.keyExtractor.bind(this);
    this.onSnapToItem = this.onSnapToItem.bind(this);
  }

  onSnapToItem(activeDotIndex) {
    this.setState({ activeDotIndex });
    triggerMediumHapticFeedback();
  }

  keyExtractor(item) {
    return `ImageCarousal${item}`;
  }

  renderItem({ item }) {
    return <ImageCarousalCard url={item} />;
  }

  render() {
    return (
      <ImageCarousalView
        renderItem={this.renderItem}
        keyExtractor={this.keyExtractor}
        data={this.props.data}
        onSnapToItem={this.onSnapToItem}
        activeDotIndex={this.state.activeDotIndex}
      />
    );
  }
}

ImageCarousal.propTypes = {
  data: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
};

export default ImageCarousal;
