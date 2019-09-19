import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';

import { connect } from 'react-redux';

import ReactDataGrid from 'react-data-grid';
import { alphaCompare, numCompare } from '../../../lib/SortComparators.js';

import './BrandTable.css';

class BrandTable extends Component {
  constructor(props) {
    super(props);
    this.columns = [
      { key: 'id', name: 'ID', sortable: true, width: 100 },
      { key: 'logo', name: 'Logo', width: 120 },
      { key: 'name', name: 'Brand Name', sortable: true },
      { key: 'total_new_listings', name: 'Total New Listings', sortable: true },
      { key: 'total_views', name: 'Total Views', sortable: true },
      { key: 'active', name: 'Active' },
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
      this.props.history.push(`/brands/${row.id}`);
    }
  }

  handleGridSort = (sortColumn, sortDirection) => {
    if (['id', 'total_new_listings', 'total_views'].includes(sortColumn)) this.setState({ sort: numCompare(sortColumn, sortDirection) });
    else if (['name'].includes(sortColumn)) this.setState({ sort: alphaCompare(sortColumn, sortDirection) });
  }

  searchFilter = (brand) => {
    const search = this.props.search.toUpperCase();
    return brand.id.toString().includes(search) ||
      brand.name.toUpperCase().includes(search);
  }

  render() {
    this.rows = this.props.brands.map((brand) => {
      return {
        id: brand.id,
        logo: <img src={brand.logo} alt='' />,
        name: brand.name,
        total_new_listings: brand.total_new_listings,
        total_views: brand.total_views,
        active: brand.active.toString(),
      };
    }).filter(this.searchFilter).sort(this.state.sort);

    return (
      <div className='BrandTable'>
        <ReactDataGrid
          columns={this.columns}
          rowsCount={this.rows.length}
          rowGetter={this.rowGetter}
          onRowClick={this.onRowClick}
          onGridSort={this.handleGridSort}
          minHeight={this.props.height}
          rowHeight={100}
        />
      </div>
    );
  }
}

BrandTable.propTypes = {
  brands: PropTypes.array.isRequired,
  search: PropTypes.string,
  height: PropTypes.number.isRequired,
};

BrandTable.defaultProps = {
  search: '',
};

const mapStateToProps = state => ({
  brands: state.inventory.brands,
});

export default withRouter(
  connect(
    mapStateToProps,
    undefined,
  )(BrandTable)
);
