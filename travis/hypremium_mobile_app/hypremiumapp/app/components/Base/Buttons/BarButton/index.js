import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import BarButtonView from './BarButtonView';

class BarButton extends PureComponent {
  render() {
    return (
      <BarButtonView
        onPress={this.props.onPress}
        text={this.props.text}
        color={this.props.color}
        fontWeight={this.props.fontWeight}
      />
    );
  }
}

BarButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  text: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  fontWeight: PropTypes.string.isRequired,
};

export default BarButton;
