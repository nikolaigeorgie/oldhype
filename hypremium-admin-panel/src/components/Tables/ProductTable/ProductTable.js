import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter, Link } from 'react-router-dom';
import { connect } from 'react-redux';

import ReactDataGrid from 'react-data-grid';
import { alphaCompare, numCompare } from '../../../lib/SortComparators.js';

import './ProductTable.css';

class ProductTable extends Component {
  constructor(props) {
    super(props);
    this.rows = [];
    this.columns = [
      { key: 'id', name: 'ID', sortable: true, width: 75 },
      { key: 'photo', name: 'Photo', width: 120 },
      { key: 'name', name: 'Name', sortable: true, resizable: true },
      { key: 'brand', name: 'Brand', width: 75 },
      { key: 'category', name: 'Category', width: 125 },
      { key: 'subcategory', name: 'Subcategory', width: 125},
      { key: 'total_views', name: 'Views', sortable: true, width: 150 },
      { key: 'state', name: 'State', sortable: true, width: 100 }
    ];

    this.state = {
      sort: () => {}
    };
  }

  rowGetter = i => {
    return this.rows[i];
  };

  handleGridSort = (sortColumn, sortDirection) => {
    if (this.props.onSort) {
      this.props.onSort(sortColumn, sortDirection);
    }
    if (['id', 'total_views', 'total_new_listings'].includes(sortColumn))
      this.setState({ sort: numCompare(sortColumn, sortDirection) });
    else if (['name', 'state'].includes(sortColumn))
      this.setState({ sort: alphaCompare(sortColumn, sortDirection) });
  };

  render() {
    if (this.props.products) {
      this.rows = this.props.products.results
        .map(product => {
          return {
            id: product.id,
            photo: (
              <img src={product.photos ? product.photos[0] : null} alt="" />
            ),
            name: (
              <Link target="_blank" to={`products/${product.id}`}>
                {product.name}
              </Link>
            ),
            brand: product.brand.name,
            category: product.subcategory.category.name,
            subcategory: product.subcategory.name,
            total_views: product.total_views,
            state: product.state
          };
        })
        .sort(this.state.sort);
    }

    return (
      <div className="ProductTable">
        <ReactDataGrid
          columns={this.columns}
          rowsCount={this.rows.length}
          rowGetter={this.rowGetter}
          onGridSort={this.handleGridSort}
          rowHeight={100}
          minHeight={this.props.height}
        />
      </div>
    );
  }
}

ProductTable.propTypes = {
  products: PropTypes.object,
  onSort: PropTypes.func,
  height: PropTypes.number.isRequired
};

ProductTable.defaultProps = {
  products: null,
  onSort: null
};

const mapStateToProps = state => ({
  products: state.inventory.products
});

export default withRouter(
  connect(
    mapStateToProps,
    undefined
  )(ProductTable)
);
