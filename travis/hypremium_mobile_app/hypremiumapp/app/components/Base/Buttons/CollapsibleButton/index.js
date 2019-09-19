import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import CollapsibleButtonView from './CollapsibleButtonView';

class CollapsibleButton extends PureComponent {
  render() {
    return (
      <CollapsibleButtonView
        text={this.props.text}
        onPress={this.props.onPress}
      />
    );
  }
}

CollapsibleButton.propTypes = {
  text: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default CollapsibleButton;
