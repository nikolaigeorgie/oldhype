import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { withRouter } from 'react-router-dom';
import qs from 'qs';
import Paginator from '../../../components/Tables/Paginator/Paginator';

import { connect } from 'react-redux';
import { getSellers } from '../../../services/people/sellers/actions.js';

import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import SellerTable from '../../../components/Tables/SellerTable/SellerTable';
import InputTextFieldDark from '../../../components/Base/InputTextFieldDark/InputTextFieldDark';
import DarkButton from '../../../components/Base/DarkButton/DarkButton';
import DDMenu from '../../../components/Base/DDMenu/DDMenu';

import { getPageNumber, getSearchQuery, getSortString, getSortOrder, getStateFilter, getStripeFilter } from '../../../lib/QueryParsers.js';
import { sellerStatesDDMenu, stripeStatusDDMenu } from '../../../lib/EntityParsers.js';

import './SellerSearch.css';

const pageSize = 20;

class SellerSearch extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: getSearchQuery(this.props.location.search) || '',
      activeSearch: getSearchQuery(this.props.location.search) || '',
      sort: {
        sortString: getSortString(this.props.location.search) || '',
        sortOrder: getSortOrder(this.props.location.search) || '',
      },
      filter: {
        state: getStateFilter(this.props.location.search) || '',
        stripe: getStripeFilter(this.props.location.search) || '',
      },
      page: getPageNumber(this.props.location.search),
      pageCount: 1,
    };
  }

  componentDidMount() {
    this.props.getSellers(pageSize, this.state.page, this.state.activeSearch, this.state.sort, this.state.filter);
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (!nextProps.location.search) {
      nextProps.history.push('/sellers?q=&sort_string=&sort_order=&stripe=&state=&page=0');
    }

    if (getPageNumber(nextProps.location.search) !== prevState.page) {
      nextProps.getSellers(pageSize, getPageNumber(nextProps.location.search), prevState.activeSearch, prevState.sort, prevState.filter);
      return { page: getPageNumber(nextProps.location.search) };
    }

    if (nextProps.sellers && nextProps.sellers.count / pageSize !== prevState.pageCount) {
      return { pageCount: nextProps.sellers.count / pageSize };
    }

    if (getSearchQuery(nextProps.location.search) !== prevState.activeSearch) {
      nextProps.getSellers(pageSize, prevState.page, getSearchQuery(nextProps.location.search), prevState.sort, prevState.filter);
      return { activeSearch: getSearchQuery(nextProps.location.search) };
    }

    if (getSortString(nextProps.location.search) !== prevState.sort.sortString || getSortOrder(nextProps.location.search) !== prevState.sort.sortOrder) {
      nextProps.getSellers(pageSize, prevState.page, prevState.activeSearch, { sortString: getSortString(nextProps.location.search), sortOrder: getSortOrder(nextProps.location.search) }, prevState.filter);
      return { sort: { sortString: getSortString(nextProps.location.search), sortOrder: getSortOrder(nextProps.location.search) } };
    }

    if (getStateFilter(nextProps.location.search) !== prevState.filter.state) {
      nextProps.getSellers(pageSize, prevState.page, prevState.activeSearch, prevState.sort, { state: getStateFilter(nextProps.location.search), stripe: prevState.filter.stripe });
      return { filter: { state: getStateFilter(nextProps.location.search), stripe: prevState.filter.stripe } };
    }
    
    if (getStripeFilter(nextProps.location.search) !== prevState.filter.stripe) {
      nextProps.getSellers(pageSize, prevState.page, prevState.activeSearch, prevState.sort, { state: prevState.filter.state, stripe: getStripeFilter(nextProps.location.search) });
      return { filter: { state: prevState.filter.state, stripe: getStripeFilter(nextProps.location.search) } };
    }

    return null;
  }

  handleInputChange = (e) => {
    this.setState({ search: e.target.value });
  }

  handleKeySubmit = (event) => {
    if (event.key === 'Enter') {
      this.submitSearch();
    }
  }

  submitSearch = () => {
    this.props.history.push(`/sellers?${
      qs.stringify({
        q: this.state.search,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        state: this.state.filter.state,
        stripe: this.state.filter.stripe,
        page: 0,
      })
    }`);
  }

  clearSearch = () => {
    this.setState({ search: '' });
    this.props.history.push(`/sellers?${
      qs.stringify({
        q: '',
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        state: '',
        stripe: '',
        page: 0,
      })
    }`);
  }

  onSort = (sortColumn, sortDirection) => {
    this.props.history.push(`/sellers?${
      qs.stringify({
        q: this.state.activeSearch,
        sort_string: sortDirection === 'NONE' ? '' : sortColumn,
        sort_order: sortDirection === 'NONE' ? '' : sortDirection.toLowerCase(),
        state: this.state.filter.state,
        stripe: this.state.filter.stripe,
        page: 0,
      })
    }`);
  }

  stateFilterOnChange = (e) => {
    this.props.history.push(`/sellers?${
      qs.stringify({
        q: this.state.search,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        state: e.target.value,
        stripe: this.state.filter.stripe,
        page: 0,
      })
    }`);
  }

  stripeFilterOnChange = (e) => {
    this.props.history.push(`/sellers?${
      qs.stringify({
        q: this.state.search,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        state: this.state.filter.state,
        stripe: e.target.value,
        page: 0,
      })
    }`);
  }

  onPageChange = (page) => {
    this.props.history.push(`/sellers?${
      qs.stringify({
        q: this.state.activeSearch,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        state: this.state.filter.state,
        stripe: this.state.filter.stripe,
        page: page.selected
      })
    }`);
  }

  render() {
    return (
      <div className='SellerSearch'>
        <InfoCard title='Sellers' id='ss-search'>
          <div id='ss-search-bar'>
            <InputTextFieldDark id='ss-search-field'
              value={this.state.search}
              onChange={this.handleInputChange}
              onKeyPress={this.handleKeySubmit}
            />
            <DarkButton id='ss-search-button'
              value='Search'
              onClick={this.submitSearch}
            />
            <DarkButton id='ss-search-button'
              value='Clear'
              onClick={this.clearSearch}
            />
          </div>

          <div id='ss-filters'>
            <DDMenu
              label='State'
              value={this.state.filter.state}
              onChange={this.stateFilterOnChange}
              options={[{ name: 'All', value: '' }].concat(sellerStatesDDMenu)}
            />
            <DDMenu
              label='Stripe Status'
              value={this.state.filter.stripe}
              onChange={this.stripeFilterOnChange}
              options={[{ name: 'All', value: '' }].concat(stripeStatusDDMenu)}
            />
          </div>
        </InfoCard>
        <InfoCard title={`${this.props.sellers ? this.props.sellers.count : 'Loading'} – Results${!this.state.activeSearch || this.state.activeSearch === '' ? '' : ` for "${this.state.activeSearch}"` }`} id='ss-seller-table'>
          <div id='ss-paginator-1'>
            <Paginator
              pageCount={this.state.pageCount}
              onPageChange={this.onPageChange}
              forcePage={this.state.page}
            />
          </div>
          <SellerTable height={480} onSort={this.onSort}/>
          <div id='ss-paginator-2'>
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

SellerSearch.propTypes = {
  getSellers: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  sellers: state.people.sellers,
});

const mapDispatchToProps = dispatch => ({
  getSellers: (limit, offset, q, sort, filter) => { dispatch(getSellers(limit, offset, q, sort, filter)); },
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  )(SellerSearch)
);
