import React, { PureComponent } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import ShowAllFilterManager from '../ShowAllFilterManager';

class ShowAllHeader extends PureComponent {
  render() {
    return (
      <View style={styles.showAllContainer}>
        <View>
          <Text style={styles.headerText}>{this.props.headerText}</Text>
          <Text style={styles.amountAddedText}>{`${
            this.props.totalAddedProducts
          } + items added today`}</Text>
        </View>
        <View style={styles.filterContainer}>
          <ShowAllFilterManager
            applyFilter={this.props.applyFilter}
            brandsIsVisible
            categoriesIsVisible
          />
        </View>
      </View>
    );
  }
}

ShowAllHeader.propTypes = {
  applyFilter: PropTypes.func.isRequired,
  totalAddedProducts: PropTypes.number.isRequired,
  headerText: PropTypes.string.isRequired,
};

export default ShowAllHeader;
