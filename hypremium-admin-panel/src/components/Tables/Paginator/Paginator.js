import React, { Component } from 'react';
import PropTypes from 'prop-types';
import ReactPaginate from 'react-paginate';

import TableLimitDropDown from '../TableLimitDropDown';
import './Paginator.css';

export default class Paginator extends Component {
  render() {
    return (
      <div className={'paginator-container'}>
        <TableLimitDropDown />
        <ReactPaginate
          containerClassName="Paginator sb-no-select"
          pageClassName="pag-item"
          pageLinkClassName="pag-item-text"
          activeClassName="pag-item-active"
          breakClassName="pag-break"
          nextClassName="pag-next"
          previousClassName="pag-prev"
          previousLabel={'previous'}
          nextLabel={'next'}
          marginPagesDisplayed={1}
          pageRangeDisplayed={4}
          initialPage={0}
          disableInitialCallback
          pageCount={this.props.pageCount}
          onPageChange={this.props.onPageChange}
          forcePage={this.props.forcePage}
        />
      </div>
    );
  }
}

Paginator.propTypes = {
  onPageChange: PropTypes.func.isRequired,
  forcePage: PropTypes.number.isRequired,
};
