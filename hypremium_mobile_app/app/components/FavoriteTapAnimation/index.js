import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import FavoriteTapAnimationView from './FavoriteTapAnimationView';

class FavoriteTapAnimation extends PureComponent {
  render() {
    return <FavoriteTapAnimationView opacity={this.props.opacity} />;
  }
}

FavoriteTapAnimation.propTypes = {
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};

export default FavoriteTapAnimation;
