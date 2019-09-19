import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class Dot extends Component {
  render() {
    return (
      <View
        style={[
          styles.mainContainer,
          this.props.enabled ? styles.enabled : styles.disabled,
        ]}
      />
    );
  }
}

Dot.propTypes = {
  enabled: PropTypes.bool.isRequired,
};

export default Dot;
