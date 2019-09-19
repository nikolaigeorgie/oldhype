import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import AddressListView from './Views';

class AddressList extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      scrollEnabled: props.scrollEnabled,
      totalActiveRows: 0,
    };

    this.disableScrolling = this.disableScrolling.bind(this);
    this.enableScrolling = this.enableScrolling.bind(this);
  }

  returnColor() {
    return this.props.isDark ? '#fff' : '#000';
  }

  enableScrolling() {
    this.setState({ totalActiveRows: this.state.totalActiveRows - 1 }, () => {
      if (this.state.totalActiveRows > 0) return;
      this.setState({ scrollEnabled: true });
    });
  }

  disableScrolling() {
    this.setState({
      totalActiveRows: this.state.totalActiveRows + 1,
      scrollEnabled: false,
    });
  }

  render() {
    return (
      <AddressListView
        onClose={this.props.addedAddress}
        isDark={this.props.isDark}
        animateToSearchAddress={this.props.animateToSearchAddress}
        editAddress={this.props.editAddress}
        returnColor={this.returnColor()}
        loading={this.props.loading}
        marginTop={this.props.marginTop}
        enableScrolling={this.enableScrolling}
        disableScrolling={this.disableScrolling}
        scrollEnabled={this.state.scrollEnabled}
        addresses={this.props.addresses}
        sellerRegistrationLoading={this.props.sellerRegistrationLoading}
        hideFooter={this.props.hideFooter}
      />
    );
  }
}

AddressList.propTypes = {
  addedAddress: PropTypes.func,
  animateToSearchAddress: PropTypes.func,
  addresses: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      label: PropTypes.string,
      street_address: PropTypes.string,
      secondary_address: PropTypes.string,
      city: PropTypes.string,
      state: PropTypes.string,
      zip: PropTypes.number,
    }),
  ).isRequired,
  sellerRegistrationLoading: PropTypes.bool,
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  isDark: PropTypes.bool.isRequired,
  loading: PropTypes.bool,
  editAddress: PropTypes.func.isRequired,
  scrollEnabled: PropTypes.bool,
  hideFooter: PropTypes.bool,
};

AddressList.defaultProps = {
  addedAddress: () => {},
  animateToSearchAddress: () => {},
  marginTop: 0,
  scrollEnabled: true,
  hideFooter: false,
  sellerRegistrationLoading: false,
  loading: false,
};

const mapStateToProps = state => ({
  addresses: state.shipping.addresses.data.results,
  uuid: state.user.data.uuid,
});

export default connect(
  mapStateToProps,
  null,
)(AddressList);
