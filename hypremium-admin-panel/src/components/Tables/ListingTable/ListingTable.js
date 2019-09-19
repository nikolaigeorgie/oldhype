import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';

import { connect } from 'react-redux';
import { updateListingState } from '../../../services/inventory/listingProfile/actions.js';

import ReactDataGrid from 'react-data-grid';
import {
  alphaCompare,
  numCompare,
  dateCompare
} from '../../../lib/SortComparators.js';

import ARButton from '../../ARButton/ARButton';
import './ListingTable.css';

class ListingTable extends Component {
  constructor(props) {
    super(props);
    this.rows = [];
    this.columns = [
      { key: 'id', name: 'ID', sortable: true, width: 100 },
      { key: 'seller_id', name: 'Seller ID', sortable: true, width: 100 },
      { key: 'product_name', name: 'Product Name', sortable: true },
      { key: 'size', name: 'Size', width: 100, sortable: true },
      { key: 'asking_price', name: 'Asking Price', sortable: true, width: 125 },
      { key: 'action_deadline', name: 'Action Deadline', sortable: true },
      { key: 'state', name: 'State', sortable: true, width: 150 },
      { key: 'ar_button', name: '', width: 143 }
    ];

    this.state = {
      sort: () => {}
    };
  }

  onRowClick = (rowIndex, row, event) => {
    if (row !== undefined && event.key !== 'ar_button') {
      if (event.key === 'seller_id')
        this.props.history.push(`/sellers/${row.seller_id}`);
      else this.props.history.push(`/listings/${row.id}`);
    }
  };

  rowGetter = i => {
    return this.rows[i];
  };

  handleGridSort = (sortColumn, sortDirection) => {
    if (this.props.onSort) {
      this.props.onSort(sortColumn, sortDirection);
    }
    if (['id', 'seller_id', 'asking_price'].includes(sortColumn)) {
      this.setState({ sort: numCompare(sortColumn, sortDirection) });
    } else if (['product_name', 'size', 'state'].includes(sortColumn)) {
      this.setState({ sort: alphaCompare(sortColumn, sortDirection) });
    } else if ('action_deadline' === sortColumn) {
      this.setState({ sort: dateCompare(sortColumn, sortDirection) });
    }
  };

  arButton = (id, name) => {
    return (
      <ARButton
        onAccept={() => {
          if (
            window.confirm(
              `Are you sure you want to APPROVE this listing for ${name}?`
            )
          )
            this.props.updateListingState(id, 'list');
        }}
        onReject={() => {
          if (
            window.confirm(
              `Are you sure you want to REJECT this listing for ${name}?`
            )
          )
            this.props.updateListingState(id, 'app_reject');
        }}
      />
    );
  };

  render() {
    if (this.props.listings) {
      this.rows = this.props.listings.results
        .map(listing => {
          return {
            id: listing.id,
            seller_id: listing.seller_profile_id || 'N/A',
            product_name: (listing.product && listing.product.name) || 'N/A',
            asking_price: listing.asking_price,
            size: listing.size || ' N/A',
            action_deadline: new Date(listing.action_deadline).toString(),
            state: listing.state,
            ar_button:
              listing.state === 'pending'
                ? this.arButton(listing.id, listing.product.name)
                : null
          };
        })
        .sort(this.state.sort);
    }

    return (
      <div className="ListingTable">
        <ReactDataGrid
          columns={this.columns}
          rowsCount={this.rows.length}
          rowGetter={this.rowGetter}
          onGridSort={this.handleGridSort}
          minHeight={this.props.height}
          onRowClick={this.onRowClick}
        />
      </div>
    );
  }
}

ListingTable.propTypes = {
  listings: PropTypes.object,
  onSort: PropTypes.func,
  updateListingState: PropTypes.func.isRequired,
  height: PropTypes.number.isRequired,
  search: PropTypes.string
};

ListingTable.defaultProps = {
  search: '',
  listings: null,
  onSort: null
};

const mapStateToProps = state => ({
  listings: state.inventory.listings
});

const mapDispatchToProps = dispatch => ({
  updateListingState: (id, eventType) => {
    dispatch(updateListingState(id, eventType));
  }
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps
  )(ListingTable)
);
