import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Text, TouchableOpacity, View } from 'react-native';
import styles from './styles';

class RightEdgeView extends Component {
  render() {
    const { onRightEdgePressed } = this.props;
    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={onRightEdgePressed} style={styles.touchable}>
          <Text />
        </TouchableOpacity>
      </View>
    );
  }
}

RightEdgeView.defaultProps = {
  onRightEdgePressed: () => {},
};

RightEdgeView.propTypes = {
  onRightEdgePressed: PropTypes.func,
};

export default RightEdgeView;
