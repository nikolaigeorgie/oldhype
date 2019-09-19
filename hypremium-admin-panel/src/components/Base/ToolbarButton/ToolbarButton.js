import React, { Component } from 'react';
import PropTypes from 'prop-types';

import './ToolbarButton.css';

export default class ToolbarButton extends Component {
  render() {
    return (
      <span className='ToolbarButton' id={this.props.id} onClick={this.props.onClick}>
        {this.props.children}
      </span>
    );
  }
}

ToolbarButton.propTypes = {
  id: PropTypes.string,
  onClick: PropTypes.func.isRequired,
};

ToolbarButton.defaultProps = {
  id: null,
};
