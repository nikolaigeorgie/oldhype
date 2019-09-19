import React, { Component } from 'react';
import PropTypes from 'prop-types';
import FloatingFilterButtonView from './Views';
import { Scaled } from '../../../../themes';
import { triggerHapticFeedback } from '../../../../lib/utils/DeviceUtils';

class FloatingFilterButton extends Component {
  constructor(props) {
    super(props);
    this.onPress = this.onPress.bind(this);
  }

  onPress() {
    triggerHapticFeedback();
    this.props.onPress();
  }

  render() {
    return (
      <FloatingFilterButtonView
        onPress={this.onPress}
        filterCount={this.props.filterCount}
        buttonIsVisible={this.props.buttonIsVisible}
        bottomOffset={this.props.bottomOffset}
        rightOffset={this.props.rightOffset}
      />
    );
  }
}

FloatingFilterButton.propTypes = {
  onPress: PropTypes.func,
  bottomOffset: PropTypes.number,
  rightOffset: PropTypes.number,
  filterCount: PropTypes.number,
  buttonIsVisible: PropTypes.bool.isRequired,
};

FloatingFilterButton.defaultProps = {
  onPress: () => {},
  filterCount: 0,
  bottomOffset: Scaled.screen.width / 4,
  rightOffset: Scaled.screen.width * 0.07,
};

export default FloatingFilterButton;
