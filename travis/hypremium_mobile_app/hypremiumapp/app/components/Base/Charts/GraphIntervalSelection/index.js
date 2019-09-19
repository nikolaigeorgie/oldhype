import React, { PureComponent } from 'react';
import { FlatList, TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class GraphIntervalSelection extends PureComponent {
  renderItem(item, index) {
    const isSelected = index === this.props.selectedInterval;
    const textStyle = isSelected
      ? styles.sortOptionTextSelected
      : styles.sortOptionText;
    return (
      <TouchableOpacity
        style={styles.sortOptionButton}
        onPress={() => this.props.onPress(index)}
      >
        <Text style={textStyle} key={item.key}>
          {item.key}
        </Text>
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <FlatList
        scrollEnabled={false}
        snapToAlignment="center"
        contentContainerStyle={styles.contentContainer}
        style={styles.mainContainer}
        data={[{ key: '1D' }, { key: '1W' }, { key: '1M' }, { key: '1Y' }]}
        horizontal
        renderItem={({ item, index }) => this.renderItem(item, index)}
      />
    );
  }
}

GraphIntervalSelection.propTypes = {
  onPress: PropTypes.func.isRequired,
  selectedInterval: PropTypes.number.isRequired,
};

export default GraphIntervalSelection;
