import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import updatePage from '../../../../../services/ui/tablesize/actions.js';
import './index.css';

class TableLimitList extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      selected: props.pageSize,
    };
    this.updatePageSize = this.updatePageSize.bind(this);
  }

  updatePageSize(size) {
    this.props.updatePage(size);
    this.props.toggleDropDown();
  }

  render() {
    return (
      <ul id={'border-bug'} className={'table-limit-list'}>
        {[20, 50, 100].map((value, index) => (
          <li
            key={index}
            className={value === this.state.selected ? 'selected-size' : ''}
            onClick={() => this.updatePageSize(value)}
          >
            <p>{value}</p>
          </li>
        ))}
      </ul>
    );
  }
}

function mapStateToProps(state) {
  return {
    pageSize: state.ui.tableSize.pageSize,
  };
}

function mapDispatchToProps(dispatch) {
  return {
    updatePage: size => dispatch(updatePage(size)),
  };
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(TableLimitList);
