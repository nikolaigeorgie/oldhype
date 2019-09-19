import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated, ViewPropTypes } from 'react-native';

export default class Fade extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      visible: props.visible,
    };

    this.fadeAnim = new Animated.Value(props.visible ? 1 : 0);
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.visible) {
      this.setState({ visible: true });
    }
    Animated.timing(this.fadeAnim, {
      toValue: nextProps.visible ? 1 : 0,
      duration: this.props.speed,
    }).start(() => {
      this.setState({ visible: nextProps.visible });
    });
  }

  render() {
    const { style, children, ...rest } = this.props;

    const containerStyle = {
      opacity: this.fadeAnim,
    };

    const combinedStyle = [containerStyle, style];

    return (
      <Animated.View
        style={this.state.visible ? combinedStyle : containerStyle}
        {...rest}
      >
        {this.state.visible ? children : null}
      </Animated.View>
    );
  }
}

Fade.propTypes = {
  visible: PropTypes.bool.isRequired,
  style: ViewPropTypes.style,
  children: PropTypes.node.isRequired,
  speed: PropTypes.number.isRequired,
};

Fade.defaultProps = {
  style: {},
};
