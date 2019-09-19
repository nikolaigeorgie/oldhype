import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class Divider extends PureComponent {
  render() {
    return (
      <View
        style={[styles.divider, { marginVertical: this.props.marginVertical }]}
      />
    );
  }
}

Divider.propTypes = {
  marginVertical: PropTypes.number,
};

Divider.defaultProps = {
  marginVertical: 20,
};

export default Divider;
