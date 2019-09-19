import React, { PureComponent } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class ShowAllHeader extends PureComponent {
  render() {
    return (
      <View style={styles.showAllContainer}>
        <View>
          <Text style={styles.headerText}>{this.props.headerText}</Text>
          <Text style={styles.amountAddedText}>{`${
            this.props.totalAddedProducts
          } + total products`}</Text>
        </View>
      </View>
    );
  }
}

ShowAllHeader.propTypes = {
  totalAddedProducts: PropTypes.number.isRequired,
  headerText: PropTypes.string.isRequired,
};

export default ShowAllHeader;
