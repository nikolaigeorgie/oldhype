import React, { Component } from 'react';
import PropTypes from 'prop-types';

import qs from 'qs';
import Paginator from '../../../components/Tables/Paginator/Paginator';

import { connect } from 'react-redux';
import { getListings } from '../../../services/inventory/listings/actions.js';

import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import ListingTable from '../../../components/Tables/ListingTable/ListingTable';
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
import { listingStatesDDMenu } from '../../../lib/EntityParsers.js';

import './ListingSearch.css';

class ListingSearch extends Component {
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
  }

  componentDidMount() {
    this.props.getListings(
      this.state.pageSize,
      this.state.page,
      this.state.activeSearch,
      this.state.sort,
      this.state.filter
    );
  }

  componentDidUpdate(prevProps, prevState) {
    const currentLocation = this.props.location.search;
    const previousLocation = prevProps.location.search;
    const { getListings, listings } = this.props;

    if (
      listings &&
      prevProps.listings &&
      this.state.pageCount !== prevProps.listings.count / this.state.pageSize
    ) {
      this.setState({ pageCount: listings.count / this.state.pageSize });
    }

    if (this.state.pageSize !== prevState.pageSize) {
      getListings(
        this.state.pageSize,
        this.state.page,
        getSearchQuery(currentLocation),
        this.state.sort,
        this.state.filter
      );
    }

    if (currentLocation !== previousLocation && currentLocation !== null) {
      getListings(
        this.state.pageSize,
        this.state.page,
        getSearchQuery(currentLocation),
        this.state.sort,
        this.state.filter
      );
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
      nextProps.listings &&
      nextProps.listings.count / pageSize !== prevState.pageCount
    ) {
      return { pageCount: nextProps.listings.count / pageSize };
    }

    if (prevState.activeSearch !== getSearchQuery(nextProps.location.search)) {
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
      return {
        filter: {
          state: getStateFilter(nextProps.location.search),
        },
      };
    }
    return null;
  }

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
      `/listings?${qs.stringify({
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
      `/listings?${qs.stringify({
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
      `/listings?${qs.stringify({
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
      `/listings?${qs.stringify({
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
      `/listings?${qs.stringify({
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
      <div className="ListingSearch">
        <InfoCard title="Listings" id="ls-search">
          <div id="ls-search-bar">
            <InputTextFieldDark
              id="ls-search-field"
              value={this.state.search}
              onChange={this.handleInputChange}
              onKeyPress={this.handleKeySubmit}
            />
            <DarkButton
              id="ls-search-button"
              value="Search"
              onClick={this.submitSearch}
            />
            <DarkButton
              id="ls-search-button"
              value="Clear"
              onClick={this.clearSearch}
            />
          </div>

          <div id="ls-filters">
            <DDMenu
              label="State"
              value={this.state.filter.state}
              onChange={this.stateFilterOnChange}
              options={[{ name: 'All', value: '' }].concat(listingStatesDDMenu)}
            />
          </div>
        </InfoCard>
        <InfoCard
          title={`${
            this.props.listings ? this.props.listings.count : 'Loading'
          } – Results${
            !this.state.activeSearch || this.state.activeSearch === ''
              ? ''
              : ` for "${this.state.activeSearch}"`
          }`}
          id="ls-listing-table"
        >
          <div id="ls-paginator-1">
            <Paginator
              pageCount={this.state.pageCount}
              onPageChange={this.onPageChange}
              forcePage={this.state.page}
            />
          </div>
          <ListingTable
            height={this.state.pageSize * 37 + 10}
            onSort={this.onSort}
          />
          <div id="ls-paginator-2">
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

ListingSearch.propTypes = {
  getListings: PropTypes.func.isRequired,
  listings: PropTypes.object,
};

const mapStateToProps = state => ({
  pageSize: state.ui.tableSize.pageSize,
  listings: state.inventory.listings,
});

const mapDispatchToProps = dispatch => ({
  getListings: (limit, offset, q, sort, filter) => {
    dispatch(getListings(limit, offset, q, sort, filter));
  },
});

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ListingSearch);
