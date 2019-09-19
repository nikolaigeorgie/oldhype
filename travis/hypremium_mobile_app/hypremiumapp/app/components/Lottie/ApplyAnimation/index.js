import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import ApplyAnimationView from './ApplyAnimationView';

const MINIMUM_TOTAL_ITEMS = 0;

class ApplyAnimation extends PureComponent {
  constructor(props) {
    super(props);
    this.progress = new Animated.Value(0);
  }

  componentWillReceiveProps(nextProps) {
    const isSelected = Object.values(nextProps.activeFilters).some(item => {
      if (item > MINIMUM_TOTAL_ITEMS) {
        return true;
      }
      return false;
    });

    const value = isSelected ? 1 : 0;
    this.animate(value);
  }

  animate(toValue) {
    Animated.timing(this.progress, {
      toValue,
      duration: 925,
    }).start();
  }

  render() {
    return (
      <ApplyAnimationView
        onPress={this.props.onPress}
        progress={this.progress}
      />
    );
  }
}

ApplyAnimation.propTypes = {
  activeFilters: PropTypes.shape({
    categories: PropTypes.number,
    brands: PropTypes.number,
    clothingSizes: PropTypes.number,
    shoeSizes: PropTypes.number,
    pantSizes: PropTypes.number,
  }).isRequired,
  onPress: PropTypes.func.isRequired,
};
export default ApplyAnimation;
