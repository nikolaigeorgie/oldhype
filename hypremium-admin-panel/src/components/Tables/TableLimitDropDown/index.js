import React, { Component } from 'react';
import './index.css';
import { DropDownHeader, TableLimitList } from './DropDownViews';

class TableLimitDropDown extends Component {
  constructor() {
    super();
    this.state = {
      open: false,
      header: 'limit',
    };
    this.handleClick = this.handleClick.bind(this);
    this.toggleDropDown = this.toggleDropDown.bind(this);
  }

  toggleDropDown() {
    this.setState(prevState => ({ open: !prevState.open }));
  }

  componentWillMount() {
    document.addEventListener('mousedown', this.handleClick, false);
  }

  componentWillUnmount() {
    document.removeEventListener('mousedown', this.handleClick, false);
  }

  handleClick(e) {
    if (!this.node.contains(e.target)) {
      this.setState({ open: false });
    }
  }

  render() {
    return (
      <div className={'table-limit-dropdown'} ref={node => (this.node = node)}>
        <DropDownHeader
          toggleDropDown={this.toggleDropDown}
          open={this.state.open}
        />
        {this.state.open && (
          <TableLimitList toggleDropDown={this.toggleDropDown} />
        )}
      </div>
    );
  }
}

export default TableLimitDropDown;
