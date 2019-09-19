import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { withRouter } from 'react-router-dom';
import qs from 'qs';

import { connect } from 'react-redux';
import { getUsers } from '../../../services/people/users/actions.js';

import Paginator from '../../../components/Tables/Paginator/Paginator';
import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import UserTable from '../../../components/Tables/UserTable/UserTable';
import InputTextFieldDark from '../../../components/Base/InputTextFieldDark/InputTextFieldDark';
import DarkButton from '../../../components/Base/DarkButton/DarkButton';

import { getPageNumber, getSearchQuery, getSortString, getSortOrder } from '../../../lib/QueryParsers.js';

import './UserSearch.css';

const pageSize = 20;

class UserSearch extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: getSearchQuery(this.props.location.search),
      activeSearch: getSearchQuery(this.props.location.search),
      sort: {
        sortString: getSortString(this.props.location.search),
        sortOrder: getSortOrder(this.props.location.search),
      },
      page: getPageNumber(this.props.location.search),
      pageCount: 1,
    };
  }

  componentDidMount() {
    this.props.getUsers(pageSize, this.state.page, this.state.activeSearch, this.state.sort);
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (!nextProps.location.search) {
      nextProps.history.push('/users?q=&sort_string=&sort_order=&page=0');
    }

    if (getPageNumber(nextProps.location.search) !== prevState.page) {
      nextProps.getUsers(pageSize, getPageNumber(nextProps.location.search), prevState.activeSearch, prevState.sort);
      return { page: getPageNumber(nextProps.location.search) };
    }

    if (nextProps.users && nextProps.users.count / pageSize !== prevState.pageCount) {
      return { pageCount: nextProps.users.count / pageSize };
    }

    if (getSearchQuery(nextProps.location.search) !== prevState.activeSearch) {
      nextProps.getUsers(pageSize, prevState.page, getSearchQuery(nextProps.location.search), prevState.sort);
      return { activeSearch: getSearchQuery(nextProps.location.search) };
    }

    if (getSortString(nextProps.location.search) !== prevState.sort.sortString || getSortOrder(nextProps.location.search) !== prevState.sort.sortOrder) {
      nextProps.getUsers(pageSize, prevState.page, prevState.activeSearch, { sortString: getSortString(nextProps.location.search), sortOrder: getSortOrder(nextProps.location.search) });
      return { sort: { sortString: getSortString(nextProps.location.search), sortOrder: getSortOrder(nextProps.location.search) } };
    }

    return null;
  }

  searchOnChange = (e) => {
    this.setState({ search: e.target.value });
  }

  handleKeySubmit = (event) => {
    if (event.key === 'Enter') {
      this.submitSearch();
    }
  }

  submitSearch = () => {
    this.props.history.push(`/users?${
      qs.stringify({
        q: this.state.search,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        page: 0,
      })
    }`);
  }

  clearSearch = () => {
    this.setState({ search: '' });
    this.props.history.push(`/users?${
      qs.stringify({
        q: '',
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        page: 0,
      })
    }`);
  }

  onSort = (sortColumn, sortDirection) => {
    this.props.history.push(`/users?${
      qs.stringify({
        q: this.state.activeSearch,
        sort_string: sortDirection === 'NONE' ? '' : sortColumn,
        sort_order: sortDirection === 'NONE' ? '' : sortDirection.toLowerCase(),
        page: 0,
      })
    }`);
  }

  onPageChange = (page) => {
    this.props.history.push(`/users?${
      qs.stringify({
        q: this.state.activeSearch,
        sort_string: this.state.sort.sortString,
        sort_order: this.state.sort.sortOrder,
        page: page.selected,
      })
    }`);
  }

  render() {
    return (
      <div className='UserSearch'>
        <InfoCard title='Users' id='us-search'>
          <InputTextFieldDark id='us-search-field'
            value={this.state.search}
            onChange={this.searchOnChange}
            onKeyPress={this.handleKeySubmit}
          />
          <DarkButton id='us-search-button'
            value='Search'
            onClick={this.submitSearch}
          />
          <DarkButton id='us-search-button'
            value='Clear'
            onClick={this.clearSearch}
          />
        </InfoCard>
        <InfoCard title={`${this.props.users ? this.props.users.count : 'Loading'} – Results`} id='us-user-table'>
          <div id='us-paginator-1'>
            <Paginator
              pageCount={this.state.pageCount}
              onPageChange={this.onPageChange}
              forcePage={this.state.page}
            />
          </div>
          <UserTable height={480} onSort={this.onSort}/>
          <div id='us-paginator-2'>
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

UserSearch.propTypes = {
  getUsers: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  users: state.people.users,
});

const mapDispatchToProps = dispatch => ({
  getUsers: (limit, offset, q, sort) => { dispatch(getUsers(limit, offset, q, sort)); },
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  )(UserSearch)
);
