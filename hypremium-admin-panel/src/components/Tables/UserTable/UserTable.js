import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import PropTypes from 'prop-types';

import { connect } from 'react-redux';

import ReactDataGrid from 'react-data-grid';
import { alphaCompare } from '../../../lib/SortComparators.js';

class UserTable extends Component {
  constructor(props) {
    super(props);
    this.rows = [];
    this.columns = [
      { key: 'id', name: 'ID', width: 100 },
      { key: 'preferred_username', name: 'Username', sortable: true, width: 200 },
      { key: 'full_name', name: 'Full Name', sortable: true },
      { key: 'email', name: 'Email', sortable: true },
      { key: 'phone_number', name: 'Phone' },
      { key: 'dob', name: 'DOB', width: 125, sortable: true },
    ];

    this.state = {
      sort: () => {},
    };
  }

  rowGetter = (i) => {
    return this.rows[i];
  }

  onRowClick = (rowIndex, row, event) => {
    if (row !== undefined) {
      this.props.history.push(`/users/${row.id}`);
    }
  }

  handleGridSort = (sortColumn, sortDirection) => {
    if (this.props.onSort) { this.props.onSort(sortColumn, sortDirection); }
    if (['username', 'full_name', 'email'].includes(sortColumn)) this.setState({ sort: alphaCompare(sortColumn, sortDirection) });
  }

  searchFilter = (user) => {
    const search = this.props.search.toUpperCase();
    return user.id.toString().includes(search) ||
      user.preferred_username.toString().includes(search) ||
      user.full_name.toUpperCase().includes(search) ||
      user.email.toUpperCase().includes(search) ||
      user.phone_number.toUpperCase().includes(search) ||
      user.dob.toUpperCase().includes(search);
  }

  render() {
    if (this.props.users) {
      this.rows = this.props.users.results.map((user) => {
        return {
          id: user.id,
          preferred_username: user.preferred_username,
          full_name: user.full_name,
          email: user.email,
          phone_number: user.phone_number,
          dob: new Date(user.dob).toDateString(),
        };
      }).sort(this.state.sort);
    }

    return (
      <div className='UserTable'>
        <ReactDataGrid
          columns={this.columns}
          rowsCount={this.rows.length}
          rowGetter={this.rowGetter}
          onRowClick={this.onRowClick}
          onGridSort={this.handleGridSort}
          minHeight={this.props.height}
        />
      </div>
    );
  }
}

UserTable.propTypes = {
  users: PropTypes.object,
  onSort: PropTypes.func,
  height: PropTypes.number.isRequired,
};

UserTable.defaultProps = {
  users: null,
  onSort: null,
};

const mapStateToProps = state => ({
  users: state.people.users,
});

export default withRouter(
  connect(
    mapStateToProps,
    undefined,
  )(UserTable)
);
