import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';
import './SidebarItem.css';

class SidebarItem extends Component {
  onClick = () => {
    if (this.props.onClick) {
      this.props.onClick();
    }
    if (this.props.path) {
      this.props.history.push(this.props.path);
    }
  }

  setClassName = () => {
    return (
      `SidebarItem
      sb-no-select
      ${this.props.folder ? 'si-folder' : null}
      ${this.props.history.location.pathname.includes(this.props.path) ? 'si-active': null}
      `
    );
  }

  render() {
    return (
      <div className={this.setClassName()} onClick={this.onClick}>
        <p className='si-text'>
          <span className='si-icon'>{this.props.icon}</span>
          {this.props.text}
        </p>
      </div>
    );
  }
}

SidebarItem.propTypes = {
  onClick: PropTypes.func,
  path: PropTypes.string,
  history: PropTypes.object.isRequired,
  folder: PropTypes.bool,
  icon: PropTypes.element,
  text: PropTypes.string.isRequired,
};

SidebarItem.defaultProps = {
  onClick: null,
  path: null,
  folder: false,
  icon: null,
};

export default withRouter(SidebarItem);
