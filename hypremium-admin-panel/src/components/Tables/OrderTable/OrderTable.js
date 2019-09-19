import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';

import ReactDataGrid from 'react-data-grid';
import { alphaCompare, numCompare } from '../../../lib/SortComparators.js';
import './OrderTable.css';

class OrderTable extends Component {
  constructor(props) {
    super(props);
    this.rows = [];
    this.columns = [
      { key: 'id', name: 'ID', sortable: true, width: 75 },
      { key: 'charge_amount', name: 'charge amount', width: 110 },
      { key: 'listing_id', name: 'Listing ID', sortable: true, width: 100 },
      {
        key: 'order_number',
        name: 'Order Number',
        width: 100,
        sortable: true
      },
      { key: 'product_name', name: 'Product Name', sortable: true },
      { key: 'state', name: 'State', width: 210, sortable: true }
    ];
    this.state = {
      sort: () => {}
    };
  }

  rowGetter = i => {
    return this.rows[i];
  };

  onRowClick = (rowIndex, row, event) => {
    if (row !== undefined) {
      this.props.history.push(`/orders/${row.id}`);
    }
  };

  handleGridSort = (sortColumn, sortDirection) => {
    if (this.props.onSort) {
      this.props.onSort(sortColumn, sortDirection);
    }
    if (['id', 'listing_id'].includes(sortColumn))
      this.setState({ sort: numCompare(sortColumn, sortDirection) });
    else if (
      ['product_name', 'stripe_charge_id', 'order_number', 'state'].includes(
        sortColumn
      )
    )
      this.setState({ sort: alphaCompare(sortColumn, sortDirection) });
  };

  render() {
    if (this.props.orders) {
      let orders = this.props.orders.results.filter(
        order => order.listing && order.state !== 'offer_created'
      );
      this.rows = orders
        .map(order => {
          if (!order.listing) {
            return {
              id: order.id,
              listing_id: order.listing.id,
              charge_amount: `$${Math.round(order.charge_amount / 100).toFixed(
                2
              )}`,
              order_number: order.order_number,
              product_name: order.listing.product.name,
              state: order.state
            };
          } else {
            return {
              id: order.id,
              listing_id: order.listing.id,
              charge_amount: `$${Math.round(order.charge_amount / 100).toFixed(
                2
              )}`,
              order_number: order.order_number,
              product_name: order.listing.product.name,
              state: order.state
            };
          }
        })
        .sort(this.state.sort);
    }
    return (
      <div className="OrderTable">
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

OrderTable.propTypes = {
  orders: PropTypes.object,
  search: PropTypes.string,
  onSort: PropTypes.func,
  height: PropTypes.number.isRequired
};

OrderTable.defaultProps = {
  search: '',
  onSort: null
};

const mapStateToProps = state => ({
  orders: state.shipping.orders
});

export default withRouter(
  connect(
    mapStateToProps,
    undefined
  )(OrderTable)
);
