import React, { PureComponent } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import Dot from '../../Views/Dot';

class SettingsListItemToggle extends PureComponent {
  constructor(props) {
    super(props);

    this.handleOnPress = this.handleOnPress.bind(this);
  }

  handleOnPress() {
    return this.props.handleOnPress(this.props.item.id);
  }

  render() {
    return (
      <TouchableOpacity
        style={styles.mainContainer}
        onPress={this.handleOnPress}
      >
        <Text
          style={this.props.item.isActive ? styles.text : styles.notActiveText}
        >
          {this.props.item.title}
        </Text>
        <Dot enabled={this.props.item.isActive} />
      </TouchableOpacity>
    );
  }
}

SettingsListItemToggle.propTypes = {
  item: PropTypes.shape({
    isActive: PropTypes.bool.isRequired,
    title: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
  }).isRequired,
  handleOnPress: PropTypes.func.isRequired,
};

export default SettingsListItemToggle;
