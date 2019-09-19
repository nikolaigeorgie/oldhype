import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

export default class BlankView extends PureComponent {
  render() {
    return <View style={styles.blankView}>{this.props.children}</View>;
  }
}

BlankView.propTypes = {
  children: PropTypes.arrayOf(PropTypes.node.isRequired),
};

BlankView.defaultProps = {
  children: null,
};
