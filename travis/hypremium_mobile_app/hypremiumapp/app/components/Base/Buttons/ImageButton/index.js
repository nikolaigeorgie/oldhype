import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import ImageButtonView from './ImageButtonView';

class ImageButton extends PureComponent {
  render() {
    return (
      <ImageButtonView
        onPress={this.props.onPress}
        image={this.props.image}
        style={this.props.style}
        loading={this.props.loading}
      />
    );
  }
}

ImageButton.propTypes = {
  loading: PropTypes.bool,
  onPress: PropTypes.func.isRequired,
  image: PropTypes.number.isRequired,
  style: PropTypes.objectOf(
    PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  ).isRequired,
};

ImageButton.defaultProps = {
  loading: false,
};

export default ImageButton;
