import React, { Component } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class CreditCardListHeader extends Component {
  render() {
    const { title, fees, description } = this.props.header;
    return (
      <View style={styles.containerView}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>{title}</Text>
          <Text style={styles.feeText}>{fees}</Text>
        </View>
        <Text style={styles.descriptionText}>{description}</Text>
      </View>
    );
  }
}

CreditCardListHeader.propTypes = {
  header: PropTypes.shape({
    fees: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
};

export default CreditCardListHeader;
