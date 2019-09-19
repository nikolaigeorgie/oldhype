import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';

import { connect } from 'react-redux';
import { updateSellerState } from '../../../services/people/sellerProfile/actions.js';

import ReactDataGrid from 'react-data-grid';
import { alphaCompare, numCompare } from '../../../lib/SortComparators.js';

import ARButton from '../../ARButton/ARButton';

class SellerTable extends Component {
  constructor(props) {
    super(props);
    this.rows = [];
    this.columns = [
      { key: 'id', name: 'ID', sortable: true, width: 75 },
      {
        key: 'stripe_verification_status',
        name: 'stripe status',
        width: 100,
        sortable: true
      },
      { key: 'stripe_provided_last4_ssn', name: 'ssn provided', width: 100 },
      { key: 'preferred_username', name: 'Username', sortable: true },
      { key: 'legal_name', name: 'Legal Name', sortable: true },
      { key: 'email', name: 'E-Mail', sortable: true },
      { key: 'phone_number', name: 'Phone Number', width: 120 },
      { key: 'listings', name: '# of Listings', sortable: true, width: 120 },
      { key: 'points', name: 'Points', sortable: true, width: 100 },
      { key: 'state', name: 'State', width: 200 },
      { key: 'ar_button', name: '', width: 143 }
    ];

    this.state = {
      sort: () => {}
    };
  }

  onRowClick = (rowIndex, row, event) => {
    if (row !== undefined && event.key !== 'ar_button') {
      this.props.history.push(`/sellers/${row.id}`);
    }
  };

  rowGetter = i => {
    return this.rows[i];
  };

  handleGridSort = (sortColumn, sortDirection) => {
    if (this.props.onSort) {
      this.props.onSort(sortColumn, sortDirection);
    }
    if (['id', 'listings', 'points'].includes(sortColumn))
      this.setState({ sort: numCompare(sortColumn, sortDirection) });
    else if (
      [
        'preferred_username',
        'legal_name',
        'email',
        'state',
        'stripe_verification_status'
      ].includes(sortColumn)
    )
      this.setState({ sort: alphaCompare(sortColumn, sortDirection) });
  };

  arButton = (id, name) => {
    return (
      <ARButton
        onAccept={() => {
          if (window.confirm(`Are you sure you want to APPROVE ${name}?`))
            this.props.updateSellerState(id, 'approve');
        }}
        onReject={() => {
          if (window.confirm(`Are you sure you want to REJECT ${name}?`))
            this.props.updateSellerState(id, 'reject');
        }}
      />
    );
  };

  render() {
    if (this.props.sellers !== null) {
      const sellers = this.props.sellers.results.filter(
        seller => seller.user !== null
      );
      this.rows = sellers
        .map(seller => {
          return {
            id: seller.id,
            stripe_verification_status: seller.stripe_verification_status,
            stripe_provided_last4_ssn: `${seller.stripe_provided_last4_ssn}`,
            preferred_username: seller.user.preferred_username,
            legal_name: seller.user.full_name,
            email: seller.user.email,
            phone_number: seller.user.phone_number,
            listings: seller.listing_ids ? seller.listing_ids.length : 0,
            points: seller.points,
            state: seller.state,
            ar_button:
              seller.state === 'pending'
                ? this.arButton(seller.id, seller.legal_name)
                : null
          };
        })
        .sort(this.state.sort);
    }

    return (
      <div className="SellerTable">
        <ReactDataGrid
          columns={this.columns}
          rowsCount={this.rows.length}
          rowGetter={this.rowGetter}
          enableCellSelect={true}
          onRowClick={this.onRowClick}
          onGridSort={this.handleGridSort}
          minHeight={this.props.height}
        />
      </div>
    );
  }
}

SellerTable.propTypes = {
  sellers: PropTypes.object,
  updateSellerState: PropTypes.func.isRequired,
  height: PropTypes.number.isRequired
};

SellerTable.defaultProps = {
  sellers: null
};

const mapStateToProps = state => ({
  sellers: state.people.sellers
});

const mapDispatchToProps = dispatch => ({
  updateSellerState: (id, eventType) => {
    dispatch(updateSellerState(id, eventType));
  }
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps
  )(SellerTable)
);
