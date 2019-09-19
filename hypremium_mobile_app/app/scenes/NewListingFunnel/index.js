import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import NewSellItemScreen from '../NewListingsScreens';
import SellerApply from '../../components/Seller/SellerApply';
import SellerInReview from '../../components/Seller/SellerInReview';
import SellerRejected from '../../components/Seller/SellerRejected';
import noInternetHoc from '../../components/NoInternetHOC';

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
          componentId={this.props.componentId}
        />
      );
    } else if (sellerStatus === 'rejected') {
      return <SellerRejected isTabView componentId={this.props.componentId} />;
    } else if (sellerStatus === 'pending') {
      return <SellerInReview isTabView componentId={this.props.componentId} />;
    }
    return <SellerApply isTabView componentId={this.props.componentId} />;
  }
}

NewListingFunnel.propTypes = {
  sellerStatus: PropTypes.string,
  clearSearchText: PropTypes.bool,
  componentId: PropTypes.string.isRequired,
};

NewListingFunnel.defaultProps = {
  sellerStatus: '',
  clearSearchText: false,
};

const mapStateToProps = state => ({
  sellerStatus: state.user.sellerProfile.state,
  isConnected: state.network.isConnected,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

const wrappedNewListingFunnel = noInternetHoc(NewListingFunnel);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(wrappedNewListingFunnel);
