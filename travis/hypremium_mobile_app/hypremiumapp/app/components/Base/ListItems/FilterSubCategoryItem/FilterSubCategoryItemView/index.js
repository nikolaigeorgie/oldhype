import React, { Component } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class FilterSubCategoryItemView extends Component {
  render() {
    const { selected, name } = this.props;
    const textStyles = selected ? styles.selectedText : styles.unselectedText;
    return (
      <TouchableOpacity
        style={styles.textContainer}
        onPress={this.props.switchSelection}
      >
        <Text style={textStyles}>{name}</Text>
      </TouchableOpacity>
    );
  }
}

FilterSubCategoryItemView.propTypes = {
  switchSelection: PropTypes.func.isRequired,
  selected: PropTypes.bool.isRequired,
  name: PropTypes.string.isRequired,
};

export default FilterSubCategoryItemView;
