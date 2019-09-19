import React, { Component } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class SoldListingDetailsCardView extends Component {
  render() {
    return (
      <View style={styles.mainContainer}>
        <TouchableOpacity style={styles.buttonContainer}>
          <Text style={styles.text}>APPLY FILTERS</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

SoldListingDetailsCardView.propTypes = {};

export default SoldListingDetailsCardView;
