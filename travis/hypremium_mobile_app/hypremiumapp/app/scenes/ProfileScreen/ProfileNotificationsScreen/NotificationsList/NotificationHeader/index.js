import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import { Colors } from '../../../../../themes';
import styles from './styles';

class NotificationsHeader extends PureComponent {
  render() {
    const { header } = this.props;

    return (
      <View style={styles.container}>
        <Text style={styles.headerText}>{header}</Text>
        <View style={styles.line} />
        <View
          style={[
            styles.spacer,
            {
              backgroundColor:
                header === 'Earlier' ? Colors.earlierBackground : 'transparent',
            },
          ]}
        />
      </View>
    );
  }
}

NotificationsHeader.propTypes = {
  header: PropTypes.string.isRequired,
};

export default NotificationsHeader;
