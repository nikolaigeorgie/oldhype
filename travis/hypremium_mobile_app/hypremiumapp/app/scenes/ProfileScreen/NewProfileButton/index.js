import React, { PureComponent } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import PropTypes from 'prop-types';
import BadgeIcon from '../../../components/BadgeIcon';
import styles from './styles';

class NewProfileButton extends PureComponent {
  render() {
    const badgeCount = this.props.badgeCount.length;
    return (
      <TouchableOpacity onPress={this.props.onPress} style={styles.container}>
        <View>
          <Text style={styles.text}>{this.props.text}</Text>
          <BadgeIcon count={badgeCount} />
        </View>
      </TouchableOpacity>
    );
  }
}

NewProfileButton.propTypes = {
  text: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  badgeCount: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
    }),
  ),
};

NewProfileButton.defaultProps = {
  badgeCount: [],
};

export default NewProfileButton;
