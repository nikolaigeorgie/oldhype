import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import PropTypes from 'prop-types';

import qs from 'qs';
import Paginator from '../../../components/Tables/Paginator/Paginator';

import { connect } from 'react-redux';
import { getOrders } from '../../../services/shipping/orders/actions.js';

import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import OrderTable from '../../../components/Tables/OrderTable/OrderTable';
import InputTextFieldDark from '../../../components/Base/InputTextFieldDark/InputTextFieldDark';
import DarkButton from '../../../components/Base/DarkButton/DarkButton';
import DDMenu from '../../../components/Base/DDMenu/DDMenu';

import {
  getPageNumber,
  getSearchQuery,
  getSortString,
  getSortOrder,
  getStateFilter,
} from '../../../lib/QueryParsers.js';
import { orderStatesDDMenu } from '../../../lib/EntityParsers.js';

import './OrderSearch.css';

class OrderSearch extends Component {
  constructor(props) {
    super(props);
    this.state = {
      pageSize: this.props.pageSize,
      search: getSearchQuery(this.props.location.search) || '',
      activeSearch: getSearchQuery(this.props.location.search) || '',
      sort: {
        sortString: getSortString(this.props.location.search) || '',
        sortOrder: getSortOrder(this.props.location.search) || '',
      },
      filter: {
        state: getStateFilter(this.props.location.search) || '',
      },
      page: getPageNumber(this.props.location.search),
      pageCount: 1,
    };
    this.getOrdersCount = this.getOrdersCount.bind(this);
  }

  componentDidMount() {
    this.props.getOrders(
      this.state.pageSize,
      this.state.page,
      this.state.activeSearch,
      this.state.sort,
      this.state.filter
    );
  }

  componentDidUpdate(prevProps, prevState) {
    const previousState = JSON.stringify(prevState);
    const currentState = JSON.stringify(this.state);
    const { orders } = this.props;
    if (
      orders &&
      prevProps.orders &&
      this.state.pageCount !== prevProps.orders.count / this.state.pageSize
    ) {
      this.setState({ pageCount: orders.count / this.state.pageSize });
    }
    if (previousState !== currentState) {
      if (this.state.activeSearch === this.state.search) {
        this.props.getOrders(
          this.state.pageSize,
          this.state.page,
          this.state.activeSearch,
          this.state.sort,
          this.state.filter
        );
      }
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { pageSize } = prevState;

    if (pageSize !== nextProps.pageSize) {
      return {
        pageSize: nextProps.pageSize,
      };
    }

    if (getPageNumber(nextProps.location.search) !== prevState.page) {
      return { page: getPageNumber(nextProps.location.search) };
    }

    if (
      nextProps.orders &&
      nextProps.orders.count / pageSize !== prevState.pageCount
    ) {
      return { pageCount: nextProps.orders.count / pageSize };
    }

    if (getSearchQuery(nextProps.location.search) !== prevState.activeSearch) {
      return { activeSearch: getSearchQuery(nextProps.location.search) };
    }

    if (
      getSortString(nextProps.location.search) !== prevState.sort.sortString ||
      getSortOrder(nextProps.location.search) !== prevState.sort.sortOrder
    ) {
      return {
        sort: {
          sortString: getSortString(nextProps.location.search),
          sortOrder: getSortOrder(nextProps.location.search),
        },
      };
    }
    if (getStateFilter(nextProps.location.search) !== prevState.filter.state) {
      return { filter: { state: getStateFilter(nextProps.location.search) } };
    }

    return null;
  }

  getOrdersCount = () => {
    if (this.props.orders) {
      return this.props.orders.results.filter(
        el => el.state !== 'offer_created'
      ).length;
    } else {
      return 'Loading';
    }
  };

  handleInputChange = e => {
    this.setState({ search: e.target.value });
  };

  handleKeySubmit = event => {
    if (event.key === 'Enter') {
      this.submitSearch();
    }
  };

  submitSearch = () => {
    this.props.history.push(
      `/orders?${qs.stringify({
        q: this.state.search,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        state: this.state.filter.state,
        page: 0,
      })}`
    );
  };

  clearSearch = () => {
    this.setState({ search: '' });
    this.props.history.push(
      `/orders?${qs.stringify({
        q: '',
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        state: '',
        page: 0,
      })}`
    );
  };

  onSort = (sortColumn, sortDirection) => {
    this.props.history.push(
      `/orders?${qs.stringify({
        q: this.state.activeSearch,
        sort_string: sortDirection === 'NONE' ? '' : sortColumn,
        sort_order: sortDirection === 'NONE' ? '' : sortDirection.toLowerCase(),
        state: this.state.filter.state,
        page: 0,
      })}`
    );
  };

  stateFilterOnChange = e => {
    this.props.history.push(
      `/orders?${qs.stringify({
        q: this.state.search,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        state: e.target.value,
        page: 0,
      })}`
    );
  };

  onPageChange = page => {
    this.props.history.push(
      `/orders?${qs.stringify({
        q: this.state.activeSearch,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        state: this.state.filter.state,
        page: page.selected,
      })}`
    );
  };

  render() {
    return (
      <div className="OrderSearch">
        <InfoCard title="Orders" id="os-search">
          <div id="os-search-bar">
            <InputTextFieldDark
              id="os-search-field"
              value={this.state.search}
              onChange={this.handleInputChange}
              onKeyPress={this.handleKeySubmit}
            />
            <DarkButton
              id="os-search-button"
              value="Search"
              onClick={this.submitSearch}
            />
            <DarkButton
              id="os-search-button"
              value="Clear"
              onClick={this.clearSearch}
            />
          </div>

          <div id="os-filters">
            <DDMenu
              label="State"
              value={this.state.filter.state}
              onChange={this.stateFilterOnChange}
              options={[{ name: 'All', value: '' }].concat(orderStatesDDMenu)}
            />
          </div>
        </InfoCard>
        <InfoCard
          title={`${this.props.orders ? this.props.orders.count : 'loading'}`}
          id="os-order-table"
        >
          <div id="os-paginator-1">
            <Paginator
              pageCount={this.state.pageCount}
              onPageChange={this.onPageChange}
              forcePage={this.state.page}
            />
          </div>
          <OrderTable
            search={this.state.activeSearch}
            height={this.state.pageSize * 37 + 10}
            onSort={this.onSort}
          />
          <div id="os-paginator-2">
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
}

OrderSearch.propTypes = {
  getOrders: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  pageSize: state.ui.tableSize.pageSize,
  orders: state.shipping.orders,
});

const mapDispatchToProps = dispatch => ({
  getOrders: (limit, offset, q, sort, filter) => {
    dispatch(getOrders(limit, offset, q, sort, filter));
  },
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps
  )(OrderSearch)
);
