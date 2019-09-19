import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import NewSellItemScreen from '../NewListingsScreens';
import SellerApply from '../../components/Seller/SellerApply';
import SellerInReview from '../../components/Seller/SellerInReview';
import SellerRejected from '../../components/Seller/SellerRejected';

class NewListingFunnel extends Component {
  constructor(props) {
    super(props);
    this.state = {
      sellerStatus: props.sellerStatus,
    };
  }

  static getDerivedStateFromProps(props, state) {
    if (
      state.sellerStatus !== props.sellerStatus &&
      props.sellerStatus !== ''
    ) {
      return {
        sellerStatus: props.sellerStatus,
      };
    }
    return null;
  }

  render() {
    const { sellerStatus } = this.state;

    if (sellerStatus === 'approved') {
      return (
        <NewSellItemScreen
          isTabView
          clearSearchText={this.props.clearSearchText}
        />
      );
    } else if (sellerStatus === 'rejected') {
      return <SellerRejected isTabView />;
    } else if (sellerStatus === 'pending') {
      return <SellerInReview isTabView />;
    }
    return <SellerApply isTabView />;
  }
}

NewListingFunnel.propTypes = {
  sellerStatus: PropTypes.string,
  clearSearchText: PropTypes.bool,
};

NewListingFunnel.defaultProps = {
  sellerStatus: '',
  clearSearchText: false,
};

const mapStateToProps = state => ({
  sellerStatus: state.user.sellerProfile.state,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(NewListingFunnel);
