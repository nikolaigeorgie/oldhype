import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { FlatList } from 'react-native';
import styles from './styles';

class SellerInfoListView extends Component {
  render() {
    return (
      <FlatList
        showsHorizontalScrollIndicator={false}
        data={this.props.data}
        horizontal
        renderItem={this.props.renderItem}
        contentContainerStyle={styles.container}
      />
    );
  }
}

SellerInfoListView.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      value: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
        .isRequired,
      type: PropTypes.string.isRequired,
    }),
  ).isRequired,
  renderItem: PropTypes.func.isRequired,
};

export default SellerInfoListView;
