import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, ScrollView } from 'react-native';
import BrandsList from '../BrandsList/index';
import FilterHeader from '../../../../scenes/FilterModal/FilterHeader/index';
import styles from './styles';

class HorizontalBrandsList extends Component {
  render() {
    const chunkLength = Math.floor(this.props.brands.length / 3);
    const chunkRemainder = this.props.brands.length % 3;

    const topCutoff = chunkLength + (chunkRemainder === 0 ? 0 : 1);
    const middleCutoff = chunkLength * 2 + chunkRemainder;

    return (
      <View style={styles.container}>
        <FilterHeader text="Brands" />
        <ScrollView style={styles.scrollView} horizontal>
          <View>
            <BrandsList
              data={this.props.brands.slice(0, topCutoff)}
              onChange={index => this.props.onChange(index, 'brands')}
              marginBottom={10}
              horizontal
            />
            <BrandsList
              data={this.props.brands.slice(topCutoff, middleCutoff)}
              onChange={index =>
                this.props.onChange(index + topCutoff, 'brands')
              }
              marginBottom={10}
              horizontal
            />
            <BrandsList
              data={this.props.brands.slice(middleCutoff)}
              onChange={index =>
                this.props.onChange(index + middleCutoff, 'brands')
              }
              marginBottom={10}
              horizontal
            />
          </View>
        </ScrollView>
      </View>
    );
  }
}

HorizontalBrandsList.propTypes = {
  brands: PropTypes.arrayOf(
    PropTypes.shape({
      imageUrl: PropTypes.string.isRequired,
      isSelected: PropTypes.bool.isRequired,
    }),
  ).isRequired,
  onChange: PropTypes.func.isRequired,
};

export default HorizontalBrandsList;
