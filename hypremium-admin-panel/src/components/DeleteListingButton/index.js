import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { deleteListing } from '../../services/inventory/listingProfile/actions.js';
import { deleteProduct } from '../../services/inventory/productProfile/actions.js';
import './styles.css';

class DeleteListingButton extends Component {
  constructor(props) {
    super(props);
    this.handleDelete = this.handleDelete.bind(this);
  }

  handleDelete() {
    const shouldDelete = window.confirm(
      `Are you sure you want to delete this listing ${
        this.props.isProduct ? 'product' : 'listing'
      }?`
    );
    if (!shouldDelete) return;
    if (this.props.isProduct) {
      this.props.dispatch(deleteProduct(this.props.listingId));
    } else {
      this.props.dispatch(deleteListing(this.props.listingId));
    }
  }

  render() {
    return (
      <button onClick={this.handleDelete} className="delete-button">
        {this.props.isProduct ? 'delete product' : 'delete listing'}
      </button>
    );
  }
}

DeleteListingButton.propTypes = {
  listingId: PropTypes.number.isRequired,
  isProduct: PropTypes.bool
};

DeleteListingButton.defaultProps = {
  isProduct: false
};

export default connect(
  null,
  null
)(DeleteListingButton);
