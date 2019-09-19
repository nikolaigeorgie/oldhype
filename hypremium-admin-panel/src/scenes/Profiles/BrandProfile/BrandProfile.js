import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';

import Paginator from '../../../components/Tables/Paginator/Paginator';

import { connect } from 'react-redux';
import { getBrand } from '../../../services/inventory/brands/actions.js';
import { getProductsByBrand } from '../../../services/inventory/products/actions.js';

import ProductTable from '../../../components/Tables/ProductTable/ProductTable';
import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import InfoTable from '../../../components/Base/InfoTable/InfoTable';

import { getPageNumber } from '../../../lib/QueryParsers.js';

import './BrandProfile.css';

class BrandProfile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      pageSize: props.pageSize,
      page: getPageNumber(this.props.location.search),
      pageCount: 1,
    };
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.pageSize !== prevState.pageSize) {
      return {
        pageSize: nextProps.pageSize,
      };
    }

    if (
      nextProps.products &&
      nextProps.products.count / prevState.pageSize !== prevState.pageCount
    ) {
      return {
        pageCount: nextProps.products.count / nextProps.pageSize,
      };
    }
    return null;
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.pageSize !== this.state.pageSize) {
      this.props.getProductsByBrand(
        this.props.pageSize,
        this.state.page,
        this.props.match.params.id
      );
    }
  }

  componentDidMount() {
    this.props.getBrand(this.props.match.params.id);
    this.props.getProductsByBrand(
      this.props.pageSize,
      this.state.page,
      this.props.match.params.id
    );
  }

  onPageChange = page => {
    this.setState({ page: page.selected });
    this.props.getProductsByBrand(
      this.props.pageSize,
      page.selected,
      this.props.match.params.id
    );
  };

  brandInfo = () => {
    const { brand } = this.props;
    const info = [
      { key: 'name:', value: brand.name },
      { key: 'total_new_listings:', value: brand.total_new_listings },
      { key: 'total_views:', value: brand.total_views },
      { key: 'active:', value: brand.active.toString() },
    ];
    return <InfoTable id="bp-brand-info-table" info={info} />;
  };

  render() {
    const { brand, products, pageSize } = this.props;
    if (brand && products) {
      return (
        <div className="BrandProfile">
          <InfoCard title="Brand Profile" id="bp-brand-info">
            <img src={brand.logo} alt="" />
            {this.brandInfo()}
          </InfoCard>

          <InfoCard id="bp-products" title="Products">
            <div id="bp-paginator-1">
              <Paginator
                pageCount={products.count / pageSize}
                onPageChange={this.onPageChange}
                forcePage={this.state.page}
              />
            </div>
            <ProductTable height={this.props.pageSize * 105} />
            <div id="bp-paginator-2">
              <Paginator
                pageCount={this.state.pageCount}
                onPageChange={this.onPageChange}
                forcePage={this.state.page}
              />
            </div>
          </InfoCard>
        </div>
      );
    }
    return null;
  }
}

BrandProfile.propTypes = {
  getBrand: PropTypes.func.isRequired,
  getProductsByBrand: PropTypes.func.isRequired,
  brand: PropTypes.object,
  products: PropTypes.object,
};

BrandProfile.defaultProps = {
  brand: null,
  products: null,
};

const mapStateToProps = state => ({
  pageSize: state.ui.tableSize.pageSize,
  brand: state.inventory.brands[0],
  products: state.inventory.products,
});

const mapDispatchToProps = dispatch => ({
  getBrand: id => {
    dispatch(getBrand(id));
  },
  getProductsByBrand: (limit, offset, id) => {
    dispatch(getProductsByBrand(limit, offset, id));
  },
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps
  )(BrandProfile)
);
