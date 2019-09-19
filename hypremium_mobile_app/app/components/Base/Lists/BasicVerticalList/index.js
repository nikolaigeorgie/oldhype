import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, FlatList } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

const keyExtractor = item => `BasicVerticalList-${item}`;

class BasicVerticalList extends PureComponent {
  constructor(props) {
    super(props);
    this.renderListItem = this.renderListItem.bind(this);
  }

  renderListItem({ item }) {
    const name = item.name || item.size;

    return (
      <TouchableOpacity
        style={styles.buttonContainer}
        onPress={() => this.props.onPress(item)}
      >
        <Text style={styles.text}>{name}</Text>
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <FlatList
        style={styles.containerView}
        data={this.props.data}
        renderItem={this.renderListItem}
        keyExtractor={keyExtractor}
      />
    );
  }
}

BasicVerticalList.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({ name: PropTypes.string.isRequired }).isRequired,
  ).isRequired,
  onPress: PropTypes.func.isRequired,
};

export default BasicVerticalList;
