import React, { PureComponent } from 'react';
import { FlatList } from 'react-native';
import PropTypes from 'prop-types';
import RecentSearchesItem from '../../ListItems/RecentSearchesItem';
import styles from './styles';

class RecentSearchesList extends PureComponent {
  static registerKey(item, index) {
    return `${item.id}${index}`;
  }

  constructor(props) {
    super(props);
    this.renderRecentSearchItem = this.renderRecentSearchItem.bind(this);
  }

  renderRecentSearchItem(item) {
    return (
      <RecentSearchesItem
        item={item.item}
        onDelete={this.props.onDelete}
        closeModal={this.props.closeModal}
      />
    );
  }

  render() {
    return (
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.contentList}
        data={this.props.data}
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
        keyExtractor={RecentSearchesList.registerKey}
        renderItem={this.renderRecentSearchItem}
        showsVerticalScrollIndicator={false}
        horizontal
      />
    );
  }
}

RecentSearchesList.propTypes = {
  closeModal: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      hasBrand: PropTypes.bool.isRequired,
      hasCategory: PropTypes.bool.isRequired,
      brand: PropTypes.string,
      category: PropTypes.string,
      image: PropTypes.string,
      query: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default RecentSearchesList;
