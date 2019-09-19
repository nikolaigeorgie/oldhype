import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import './styles.css';
import { editListing } from '../../../services/inventory/listingProfile/actions';

class ListingUpdateForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      value: this.props.productId
    };
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleChange = this.handleChange.bind(this);
  }

  handleSubmit(event) {
    event.preventDefault();
    const shouldUpdate = window.confirm(
      'Are you sure you want to update this listings product id? '
    );
    if (shouldUpdate) {
      this.props.dispatch(
        editListing({
          id: this.props.id,
          product_id: parseInt(this.state.value, 10)
        })
      );
    }
  }

  handleChange(e) {
    this.setState({ value: e.target.value });
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit} className="listing-detail-form">
        <p>current product id: {this.props.productId}</p>
        <input
          onChange={this.handleChange}
          type="number"
          name="product_id"
          value={this.state.value}
        />
        <input type="submit" value="Submit" />
      </form>
    );
  }
}

ListingUpdateForm.propTypes = {
  productId: PropTypes.number.isRequired
};

export default connect(
  null,
  null
)(ListingUpdateForm);
