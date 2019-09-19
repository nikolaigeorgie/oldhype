import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import OverviewButtonView from './Views';

class OverviewButton extends PureComponent {
  constructor(props) {
    super(props);
    this.opacity = new Animated.Value(0);
    this.top = new Animated.Value(this.props.height);
    this.onClick = this.onClick.bind(this);
  }

  componentDidUpdate(prevProps) {
    if (this.props.isVisible !== prevProps.isVisible) {
      const newOpacity = this.props.isVisible ? 1 : 0;
      const newTop = this.props.isVisible ? 0 : this.props.height;
      Animated.parallel([
        Animated.timing(this.opacity, {
          toValue: newOpacity,
          duration: 100,
        }),
        Animated.timing(this.top, {
          toValue: newTop,
          duration: 100,
        }),
      ]).start();
    }
  }

  onClick() {
    const { onPress, isVisible } = this.props;
    return isVisible ? onPress() : (() => {})();
  }

  render() {
    return (
      <OverviewButtonView
        {...this.props}
        onClick={this.onClick}
        opacity={this.opacity}
        top={this.top}
        isLoading={this.props.isLoading}
      />
    );
  }
}

OverviewButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  height: PropTypes.number.isRequired,
  isVisible: PropTypes.bool.isRequired,
  text: PropTypes.string,
  isLoading: PropTypes.bool,
};

OverviewButton.defaultProps = {
  text: 'OVERVIEW',
  isLoading: false,
};

export default OverviewButton;
