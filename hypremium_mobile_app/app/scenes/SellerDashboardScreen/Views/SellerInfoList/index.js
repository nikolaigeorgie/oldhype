import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import SellerInfoListView from './Views';
import SellerInfoListItem from './SellerInfoListItem';
import { sellerInfoData } from './selectors';

class SellerInfoList extends Component {
  static renderItem({ item }) {
    return <SellerInfoListItem item={item} key={item.key} />;
  }

  render() {
    return (
      <SellerInfoListView
        renderItem={SellerInfoList.renderItem}
        data={this.props.data}
      />
    );
  }
}

const mapStateToProps = state => ({
  data: sellerInfoData(state),
});

SellerInfoList.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      value: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
        .isRequired,
      type: PropTypes.string.isRequired,
      key: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default connect(
  mapStateToProps,
  null,
)(SellerInfoList);
