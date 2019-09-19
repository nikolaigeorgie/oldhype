import React, { PureComponent } from 'react';
import { Icon } from 'react-icons-kit';
import { angleUp, angleDown } from 'react-icons-kit/fa/';
import PropTypes from 'prop-types';

import './index.css';

export default class DropDownHeader extends PureComponent {
  constructor() {
    super();
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.props.toggleDropDown();
  }
  render() {
    return (
      <div className={'drop-down-header'} onClick={this.handleClick}>
        <p>table limit</p>
        <Icon icon={this.props.open ? angleUp : angleDown} />
      </div>
    );
  }
}

DropDownHeader.propTypes = {
  open: PropTypes.bool.isRequired,
  toggleDropDown: PropTypes.func.isRequired,
};
