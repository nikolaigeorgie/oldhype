import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import CardLoader from '../CardLoader';
import styles from './styles';

class TwoColumnLoader extends Component {
  render() {
    return (
      <View style={[styles.container, { marginTop: this.props.marginTop }]}>
        <View style={styles.rowContainer}>
          <CardLoader />
          <CardLoader />
        </View>
        <View style={styles.rowContainer}>
          <CardLoader marginTop="3%" />
          <CardLoader marginTop="3%" />
        </View>
        <View style={styles.rowContainer}>
          <CardLoader marginTop="3%" />
          <CardLoader marginTop="3%" />
        </View>
      </View>
    );
  }
}

TwoColumnLoader.propTypes = {
  marginTop: PropTypes.number,
};

TwoColumnLoader.defaultProps = {
  marginTop: 0,
};

export default TwoColumnLoader;
