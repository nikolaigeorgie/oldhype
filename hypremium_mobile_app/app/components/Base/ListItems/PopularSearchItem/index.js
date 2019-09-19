import React, { PureComponent } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

export default class PopularSearchItem extends PureComponent {
  constructor(props) {
    super(props);
    this.handleModalClose = this.handleModalClose.bind(this);
  }

  handleModalClose() {
    const { item, closeModal } = this.props;
    closeModal(item);
  }

  render() {
    const { item } = this.props;
    return (
      <TouchableOpacity
        onPress={this.handleModalClose}
        style={styles.searchedItemContainer}
      >
        <Text style={styles.searchedItem}>{item}</Text>
      </TouchableOpacity>
    );
  }
}

PopularSearchItem.propTypes = {
  item: PropTypes.string.isRequired,
  closeModal: PropTypes.func.isRequired,
};
