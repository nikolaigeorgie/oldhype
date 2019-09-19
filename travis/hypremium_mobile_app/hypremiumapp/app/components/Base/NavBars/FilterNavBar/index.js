import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import ApplyAnimation from '../../../Lottie/ApplyAnimation';

class FilterNavBar extends PureComponent {
  constructor(props) {
    super(props);
    this.onPress = this.onPress.bind(this);
  }

  onPress() {
    const { applyFilterButtonPressed, onCancel, activeFilters } = this.props;
    const isSelected = Object.values(activeFilters).some(item => {
      if (item > 0) {
        return true;
      }
      return false;
    });
    return isSelected ? applyFilterButtonPressed() : onCancel();
  }

  render() {
    return (
      <View style={styles.modalHeader}>
        <TouchableOpacity
          onPress={this.props.onClear}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
          style={styles.buttonContainer}
        >
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
        <View style={styles.filterContainer}>
          <Text style={styles.headerText}>Filters</Text>
        </View>

        <ApplyAnimation
          onPress={this.onPress}
          activeFilters={this.props.activeFilters}
        />
      </View>
    );
  }
}

FilterNavBar.propTypes = {
  onCancel: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
  applyFilterButtonPressed: PropTypes.func.isRequired,
  activeFilters: PropTypes.shape({
    categories: PropTypes.number,
    brands: PropTypes.number,
    clothingSizes: PropTypes.number,
    shoeSizes: PropTypes.number,
    pantSizes: PropTypes.number,
  }).isRequired,
};

export default FilterNavBar;
