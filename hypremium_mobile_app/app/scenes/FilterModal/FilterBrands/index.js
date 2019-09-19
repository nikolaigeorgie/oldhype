import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import BrandsList from '../../../components/Base/Lists/BrandsList';
import styles from './styles';

class FilterBrands extends PureComponent {
  constructor(props) {
    super(props);

    this.updateFilterState = this.updateFilterState.bind(this);
  }

  updateFilterState(index) {
    return this.props.updateFilterState(index, 'brands');
  }

  render() {
    return (
      <View style={styles.container}>
        <BrandsList
          isWhite
          onChange={this.updateFilterState}
          data={this.props.brands}
          horizontal
        />
      </View>
    );
  }
}

FilterBrands.propTypes = {
  updateFilterState: PropTypes.func.isRequired,
  brands: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      logo: PropTypes.string,
      logo_white: PropTypes.string,
    }),
  ).isRequired,
};

export default FilterBrands;
