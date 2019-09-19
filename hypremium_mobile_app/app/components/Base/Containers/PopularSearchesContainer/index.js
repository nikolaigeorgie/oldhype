import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text, FlatList } from 'react-native';
import fuzzy from 'fuzzy';
import styles from './styles';
import PopularSearchItem from '../../ListItems/PopularSearchItem/index';

class PopularSearchesContainer extends PureComponent {
  static registerKey(item, index) {
    return `${item.id}${index}`;
  }

  constructor(props) {
    super(props);
    this.data = [
      'Off White',
      'Nike',
      'Supreme',
      'Bape',
      'Adidas',
      'Yeezy',
      'Hoodie',
    ];
    this.renderItem = this.renderItem.bind(this);
  }

  renderItem({ item }) {
    return <PopularSearchItem item={item} closeModal={this.props.closeModal} />;
  }

  render() {
    const { searchText } = this.props;

    const filteredData = searchText
      ? fuzzy.filter(searchText, this.data).map(obj => obj.original)
      : this.data;

    return (
      <View style={styles.container}>
        <Text style={styles.popularHeader}>
          {searchText || 'Popular Searches'}
        </Text>
        <FlatList
          style={styles.list}
          data={filteredData}
          keyboardShouldPersistTaps="handled"
          keyExtractor={PopularSearchesContainer.registerKey}
          renderItem={this.renderItem}
          showsVerticalScrollIndicator={false}
          contentInset={{ bottom: 20 }}
        />
      </View>
    );
  }
}

PopularSearchesContainer.propTypes = {
  closeModal: PropTypes.func.isRequired,
  searchText: PropTypes.string.isRequired,
};

export default PopularSearchesContainer;
