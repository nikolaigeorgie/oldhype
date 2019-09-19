import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import SizesList from '../../../components/Base/Lists/SizesList';
import { Scaled } from '../../../themes';
import styles from './styles';

const MAX_HEIGHT = Scaled.screen.width / 2;

class FilterSizes extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <View style={styles.sizeListContainer}>
          <SizesList
            headerText="Clothing Size"
            data={this.props.clothingSizes}
            onChange={this.props.updateFilterState}
            filterType="clothingSizes"
            isFilters
            maxHeight={MAX_HEIGHT}
          />
        </View>
        <View style={styles.sizeListContainer}>
          <SizesList
            headerText="Shoe Size"
            data={this.props.shoeSizes}
            onChange={this.props.updateFilterState}
            filterType="shoeSizes"
            isFilters
            maxHeight={MAX_HEIGHT}
          />
        </View>
        <View style={styles.sizeListContainer}>
          <SizesList
            headerText="Pant Size"
            data={this.props.pantSizes}
            onChange={this.props.updateFilterState}
            filterType="pantSizes"
            isFilters
            maxHeight={MAX_HEIGHT}
          />
        </View>
      </View>
    );
  }
}

FilterSizes.propTypes = {
  clothingSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }),
  ),
  pantSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }),
  ),
  shoeSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }),
  ),
  updateFilterState: PropTypes.func.isRequired,
};

FilterSizes.defaultProps = {
  clothingSizes: [],
  pantSizes: [],
  shoeSizes: [],
};

export default FilterSizes;
