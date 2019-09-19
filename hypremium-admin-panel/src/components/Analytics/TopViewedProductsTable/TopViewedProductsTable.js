import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';

import ReactDataGrid from 'react-data-grid';

class TopViewedProductsTable extends Component {
  constructor(props) {
    super(props);
    this.columns = [
      { key: 'name', name: 'Product Name' },
      { key: 'total_views', name: 'Total Views', width: 100 },
    ];
  }

  onRowClick = (rowIndex, row) => {
    if (row !== undefined) {
      this.props.history.push(`/products/${row.id}`);
    }
  }

  rowGetter = (i) => {
    return this.rows[i];
  }

  render() {
    if (this.props.topViewedProducts) {

      this.rows = this.props.topViewedProducts.result.reports[0].data.rows.map((product) => {
        return {
          name: product.dimensions[0],
          total_views: product.metrics[0].values[0],
          id: product.metrics[0].values[1],
        };
      });

      return (
        <div className='TopViewedProductsTable'>
          <ReactDataGrid
            columns={this.columns}
            rowsCount={this.rows.length}
            rowGetter={this.rowGetter}
            onRowClick={this.onRowClick}
            minHeight={this.rows.length * 35 + 35}
          />
        </div>
      );
    }
    return null;
  }
}

const mapStateToProps = state => ({
  topViewedProducts: state.analytics.topViewedProducts,
});

export default withRouter(
  connect(
    mapStateToProps,
    undefined,
  )(TopViewedProductsTable)
);
