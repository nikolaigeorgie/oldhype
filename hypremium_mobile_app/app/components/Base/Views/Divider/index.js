import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class Divider extends PureComponent {
  render() {
    return (
      <View
        style={[
          styles.divider,
          {
            marginVertical: this.props.marginVertical,
            width: this.props.width,
          },
        ]}
      />
    );
  }
}

Divider.propTypes = {
  marginVertical: PropTypes.number,
  width: PropTypes.string,
};

Divider.defaultProps = {
  marginVertical: 20,
  width: '100%',
};

export default Divider;
