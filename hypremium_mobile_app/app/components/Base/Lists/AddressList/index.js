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
    if (this.props.scrollEnabled) return;
    this.setState({ totalActiveRows: this.state.totalActiveRows - 1 }, () => {
      if (this.state.totalActiveRows > 0) return;
      this.setState({ scrollEnabled: true });
    });
  }

  disableScrolling() {
    if (this.props.scrollEnabled) return;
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
        toggleSearchAddress={this.props.toggleSearchAddress}
        editAddress={this.props.editAddress}
        returnColor={this.returnColor()}
        loading={this.props.loading}
        marginTop={this.props.marginTop}
        enableScrolling={this.enableScrolling}
        listHeaderTop={this.props.listHeaderTop}
        disableScrolling={this.disableScrolling}
        scrollEnabled={this.state.scrollEnabled}
        addresses={this.props.addresses}
        sellerRegistrationLoading={this.props.sellerRegistrationLoading}
      />
    );
  }
}

AddressList.propTypes = {
  addedAddress: PropTypes.func,
  toggleSearchAddress: PropTypes.func,
  addresses: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      label: PropTypes.string,
      street_address: PropTypes.string,
      secondary_address: PropTypes.string,
      city: PropTypes.string,
      state: PropTypes.string,
      zip: PropTypes.string,
    }),
  ).isRequired,
  sellerRegistrationLoading: PropTypes.bool,
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  isDark: PropTypes.bool.isRequired,
  loading: PropTypes.bool,
  editAddress: PropTypes.func.isRequired,
  scrollEnabled: PropTypes.bool,
  listHeaderTop: PropTypes.number,
};

AddressList.defaultProps = {
  addedAddress: () => {},
  toggleSearchAddress: () => {},
  marginTop: 0,
  scrollEnabled: true,
  sellerRegistrationLoading: false,
  listHeaderTop: 0,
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
