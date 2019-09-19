import React, { PureComponent } from 'react';
import { Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class FilterHeader extends PureComponent {
  render() {
    return <Text style={styles.text}>{this.props.text}</Text>;
  }
}

FilterHeader.propTypes = {
  text: PropTypes.string.isRequired,
};

export default FilterHeader;
