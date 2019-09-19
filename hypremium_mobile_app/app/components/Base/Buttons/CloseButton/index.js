import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import CloseButtonView from './Views/CloseButtonView';

class CloseButton extends PureComponent {
  render() {
    return <CloseButtonView onPress={this.props.onPress} />;
  }
}

CloseButton.propTypes = {
  onPress: PropTypes.func.isRequired,
};

export default CloseButton;
