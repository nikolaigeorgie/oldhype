import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';

import { connect } from 'react-redux';

import ReactDataGrid from 'react-data-grid';
import { alphaCompare, numCompare } from '../../../lib/SortComparators.js';

import './ShipmentTable.css';

class ShipmentTable extends Component {
  constructor(props) {
    super(props);
    this.rows = [];
    this.columns = [
      { key: 'id', name: 'ID', sortable: true, width: 100 },
      { key: 'order_number', name: 'Order Number', width: 120 },
      { key: 'tracking_number', name: 'Tracking Number', sortable: true },
      { key: 'name', name: 'Product Name', sortable: true },
      { key: 'shippo_transaction_id', name: 'Transaction ID' },
      { key: 'state', name: 'State' },
      { key: 'shippo_status', name: 'Status' },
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
      this.props.history.push(`/listings/${row.listing_id}`);
    }
  }


  handleGridSort = (sortColumn, sortDirection) => {
    if (['id',  'tracking_number', 'shippo_status'].includes(sortColumn)) this.setState({ sort: numCompare(sortColumn, sortDirection) });
    else if (['order_number', 'name'].includes(sortColumn)) this.setState({ sort: alphaCompare(sortColumn, sortDirection) });
  }

  searchFilter = (shipment) => {
    const search = this.props.search.toUpperCase();

    return shipment.id.toString().includes(search)
    || shipment.order_number.includes(search)
    || shipment.tracking_number.includes(search)
    || shipment.name.includes(search)
    || shipment.shippo_transaction_id.includes(search);
  }

  render() {
    const shipments = this.props.type === 'inbound' ? this.props.inbound : this.props.outbound;
    if (shipments) {
      this.rows = shipments.map((shipment) => {
        return {
          id: shipment.id,
          order_number: shipment.order.order_number,
          tracking_number: shipment.tracking_number,
          name: shipment.order.listing.product.name,
          shippo_transaction_id: shipment.shippo_transaction_id,
          shippo_status: shipment.shippo_status,
          listing_id: shipment.order.listing.id,
          state: shipment.order.state,
        };
      }).filter(this.searchFilter).sort(this.state.sort);
    }

    return (
      <div className='ShipmentTable'>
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

ShipmentTable.propTypes = {
  search: PropTypes.string,
  height: PropTypes.number.isRequired,
};

ShipmentTable.defaultProps = {
  search: '',
};

const mapStateToProps = state => ({
  inbound: state.shipping.inbound,
  outbound: state.shipping.outbound,
});

export default withRouter(
  connect(
    mapStateToProps,
    undefined,
  )(ShipmentTable)
);
