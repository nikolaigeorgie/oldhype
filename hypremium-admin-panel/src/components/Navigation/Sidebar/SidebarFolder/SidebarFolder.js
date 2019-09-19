import React, { Component } from 'react';
import PropTypes from 'prop-types';
import DownArrow from 'react-icons/lib/fa/angle-down';
import SidebarItem from '../SidebarItem/SidebarItem';

import './SidebarFolder.css';

class SidebarFolder extends Component {
  setClassName = () => {
    return `SidebarFolder
      SidebarItem
      ${this.props.open ? 'sf-open' : null}`;
  };
  render() {
    return (
      <div className={this.setClassName()} onClick={this.props.openFolder}>
        <SidebarItem text={this.props.text} icon={this.props.icon} />
        <span className="sf-icon">
          {this.props.open ? <DownArrow /> : null}
        </span>
      </div>
    );
  }
}

SidebarFolder.propTypes = {
  open: PropTypes.bool,
  openFolder: PropTypes.func.isRequired,
  text: PropTypes.string.isRequired,
  icon: PropTypes.element,
};

SidebarFolder.defaultProps = {
  open: false,
  icon: null,
};

export default SidebarFolder;
