import React from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

const BadgeIcon = (props) => {
  if (props.count > 0) {
    return (
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{props.count}</Text>
      </View>
    );
  }

  return <View />;
};

BadgeIcon.propTypes = {
  count: PropTypes.number.isRequired,
};

export default BadgeIcon;
