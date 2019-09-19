import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import ImageCarousalCardView from './ImageCarousalCardView';

class ImageCarousalCard extends PureComponent {
  render() {
    return <ImageCarousalCardView url={this.props.url} />;
  }
}

ImageCarousalCard.propTypes = {
  url: PropTypes.string.isRequired,
};

export default ImageCarousalCard;
