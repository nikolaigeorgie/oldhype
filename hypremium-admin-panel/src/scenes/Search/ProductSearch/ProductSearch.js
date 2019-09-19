import React, { Component } from 'react';

import { withRouter } from 'react-router-dom';
import qs from 'qs';
import Paginator from '../../../components/Tables/Paginator/Paginator';

import { connect } from 'react-redux';
import { getProducts } from '../../../services/inventory/products/actions.js';

import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import ProductTable from '../../../components/Tables/ProductTable/ProductTable';
import InputTextFieldDark from '../../../components/Base/InputTextFieldDark/InputTextFieldDark';
import DarkButton from '../../../components/Base/DarkButton/DarkButton';
import DDMenu from '../../../components/Base/DDMenu/DDMenu';
import FileInputButton from '../../../components/Base/FileInputButton/FileInputButton';
import InfoCardModal from '../../../components/Base/InfoCardModal/InfoCardModal';

import {
  getPageNumber,
  getSearchQuery,
  getSortString,
  getSortOrder,
  getSubcategoryFilter,
  getStateFilter
} from '../../../lib/QueryParsers.js';
import { entityDDMenu } from '../../../lib/EntityParsers.js';

import './ProductSearch.css';

class ProductSearch extends Component {
  constructor(props) {
    super(props);
    this.state = {
      pageSize: this.props.pageSize,
      search: getSearchQuery(this.props.location.search) || '',
      activeSearch: getSearchQuery(this.props.location.search) || '',
      sort: {
        sortString: getSortString(this.props.location.search) || '',
        sortOrder: getSortOrder(this.props.location.search) || ''
      },
      categoryFilter: '',
      filter: {
        subcategory: getSubcategoryFilter(this.props.location.search) || '',
        state: 'approved'
      },
      page: getPageNumber(this.props.location.search),
      pageCount: 1,
      csvModalVisible: false,
      csv: ''
    };
  }

  componentDidMount() {
    const { getProducts } = this.props;
    getProducts(
      this.props.pageSize,
      this.state.page,
      this.state.activeSearch,
      this.state.sort,
      this.state.filter
    );
  }

  componentDidUpdate(prevProps, prevState) {
    const currentLocation = this.props.location.search;
    const previousLocation = prevProps.location.search;
    const { getProducts, products } = this.props;
    const { pageSize } = this.state;
    const filter = {
      state: getStateFilter(currentLocation),
      subcategory: getSubcategoryFilter(currentLocation)
    };
    if (
      products &&
      prevProps.products &&
      this.state.pageCount !== prevProps.products.count / this.state.pageSize
    ) {
      this.setState({ pageCount: products.count / this.state.pageSize });
    }

    if (prevState.pageSize !== this.state.pageSize) {
      getProducts(
        pageSize,
        this.state.page,
        getSearchQuery(currentLocation),
        this.state.sort,
        filter
      );
    }

    if (currentLocation !== previousLocation && currentLocation !== null) {
      getProducts(
        pageSize,
        this.state.page,
        getSearchQuery(currentLocation),
        this.state.sort,
        filter
      );
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { pageSize } = prevState;

    if (pageSize !== nextProps.pageSize) {
      return {
        pageSize: nextProps.pageSize
      };
    }

    if (getPageNumber(nextProps.location.search) !== prevState.page) {
      return { page: getPageNumber(nextProps.location.search) };
    }

    if (prevState.activeSearch !== getSearchQuery(nextProps.location.search)) {
      return {
        activeSearch: getSearchQuery(nextProps.location.search)
      };
    }

    if (
      nextProps.products &&
      nextProps.products.count / pageSize !== prevState.pageCount
    ) {
      return { pageCount: nextProps.products.count / pageSize };
    }

    if (
      getSortString(nextProps.location.search) !== prevState.sort.sortString
    ) {
      return {
        sort: {
          ...prevState.sort,
          sortString: getSortString(nextProps.location.sort)
        }
      };
    }

    if (getSortOrder(nextProps.location.search) !== prevState.sort.sortOrder) {
      return {
        sort: {
          ...prevState.sort,
          sortOrder: getSortOrder(nextProps.location.search)
        }
      };
    }

    if (
      getSubcategoryFilter(nextProps.location.search) !==
      prevState.filter.subcategory
    ) {
      return {
        filter: {
          ...prevState.filter,
          subcategory: getSubcategoryFilter(nextProps.location.search)
        }
      };
    }

    if (getStateFilter(nextProps.location.search) !== prevState.filter.state) {
      return {
        filter: {
          ...prevState.filter,
          state: getStateFilter(nextProps.location.search)
        }
      };
    }

    return null;
  }

  searchOnChange = e => {
    this.setState({ search: e.target.value });
  };

  categoryOnChange = e => {
    this.setState({ categoryFilter: e.target.value });
  };

  updateProductState = e => {
    this.props.history.push(
      `/products?${qs.stringify({
        q: this.state.search,
        page: 0,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        subcategories: this.state.filter.subcategory,
        state: e.target.value
      })}`
    );
  };

  subcategoryOnChange = e => {
    this.props.history.push(
      `/products?${qs.stringify({
        q: this.state.search,
        page: 0,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        subcategories: e.target.value,
        state: this.state.filter.state
      })}`
    );
  };

  csvModalToggle = () => {
    this.setState({ csvModalVisible: !this.state.csvModalVisible });
  };

  csvOnChange = e => {
    this.setState({ csv: e.target.value });
  };

  handleKeySubmit = event => {
    if (event.key === 'Enter') {
      this.submitSearch();
    }
  };

  submitSearch = () => {
    if (this.state.search === getSearchQuery(this.props.location.search)) {
      return;
    }
    this.props.history.push(
      `/products?${qs.stringify({
        q: this.state.search,
        page: 0,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        subcategories: this.state.filter.subcategory,
        state: this.state.filter.state
      })}`
    );
  };

  clearSearch = () => {
    this.setState({ search: '' });
    this.props.history.push(
      `/products?${qs.stringify({
        q: '',
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        subcategories: '',
        state: this.state.filter.state,
        page: 0
      })}`
    );
  };

  onSort = (sortColumn, sortDirection) => {
    this.props.history.push(
      `/products?${qs.stringify({
        q: this.state.activeSearch,
        sort_string: sortDirection === 'NONE' ? '' : sortColumn,
        sort_order: sortDirection === 'NONE' ? '' : sortDirection.toLowerCase(),
        subcategories: this.state.filter.subcategory,
        state: this.state.filter.state,
        page: 0
      })}`
    );
  };

  onPageChange = page => {
    this.props.history.push(
      `/products?${qs.stringify({
        q: this.state.activeSearch,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        subcategories: this.state.filter.subcategory,
        state: this.state.filter.state,
        page: page.selected
      })}`
    );
  };

  categoryList = () => {
    return [{ name: 'All', value: '' }].concat(
      entityDDMenu(this.props.categories)
    );
  };

  getProductState = () => {
    return [].concat(
      entityDDMenu([
        { name: 'approved', value: 'approved' },
        { name: 'pending', value: 'pending' },
        { name: 'rejected', value: 'rejected' }
      ])
    );
  };

  subcategoryList = () => {
    return [{ name: 'All', value: '' }].concat(
      entityDDMenu(
        this.props.subcategories.filter(
          s =>
            s.category_id.toString() === this.state.categoryFilter ||
            this.state.categoryFilter === ''
        )
      )
    );
  };

  addProduct = () => {
    this.props.history.push('/addProduct');
  };

  render() {
    return (
      <div className="ProductSearch">
        <button onClick={this.addProduct}>add product</button>
        <InfoCard title="Products" id="ps-search">
          <div id="ps-search-bar">
            <InputTextFieldDark
              id="ps-search-field"
              value={this.state.search}
              onChange={this.searchOnChange}
              onKeyPress={this.handleKeySubmit}
            />
            <DarkButton
              id="ps-search-button"
              value="Search"
              onClick={this.submitSearch}
            />
            <DarkButton
              id="ps-search-button"
              value="Clear"
              onClick={this.clearSearch}
            />
          </div>

          <div id="ps-filters">
            <DDMenu
              label="Category"
              value={this.state.categoryFilter}
              onChange={this.categoryOnChange}
              options={this.categoryList()}
            />
            <DDMenu
              label="State"
              value={this.state.filter.state}
              onChange={this.updateProductState}
              options={this.getProductState()}
            />
            <DDMenu
              label="Subcategory"
              value={this.state.filter.subcategory}
              onChange={this.subcategoryOnChange}
              options={this.subcategoryList()}
            />
            <DarkButton
              id="ps-search-button"
              value="Import .csv"
              onClick={this.csvModalToggle}
            />
          </div>
        </InfoCard>
        <InfoCard
          title={`${
            this.props.products ? this.props.products.count : 'Loading'
          } – Results${
            !this.state.activeSearch || this.state.activeSearch === ''
              ? ''
              : ` for "${this.state.activeSearch}"`
          }`}
          id="ps-product-table"
        >
          <div id="ps-paginator-1">
            <Paginator
              pageCount={this.state.pageCount}
              onPageChange={this.onPageChange}
              forcePage={this.state.page}
            />
          </div>
          <ProductTable
            height={this.state.pageSize * 100 + 50}
            onSort={this.onSort}
          />
          <div id="ps-paginator-2">
            <Paginator
              pageCount={this.state.pageCount}
              onPageChange={this.onPageChange}
              forcePage={this.state.page}
            />
          </div>
        </InfoCard>

        <InfoCardModal
          isOpen={this.state.csvModalVisible}
          onRequestClose={this.csvModalToggle}
          title="Import Products"
        >
          <FileInputButton value={this.state.csv} onChange={this.csvOnChange} />
          <div id="psm-button-container">
            <DarkButton
              id="psm-cancel-button"
              value="Cancel"
              onClick={this.csvModalToggle}
            />
            <DarkButton value="Upload" />
          </div>
        </InfoCardModal>
      </div>
    );
  }
}

const mapStateToProps = state => ({
  pageSize: state.ui.tableSize.pageSize,
  products: state.inventory.products,
  categories: state.inventory.categories,
  subcategories: state.inventory.subcategories
});

const mapDispatchToProps = dispatch => ({
  getProducts: (limit, offset, q, sort, filter) => {
    dispatch(getProducts(limit, offset, q, sort, filter));
  }
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps
  )(ProductSearch)
);
