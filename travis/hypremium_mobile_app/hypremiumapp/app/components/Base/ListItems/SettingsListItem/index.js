import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../../themes/Images';
import styles from './styles';

class SettingsListItem extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        style={styles.mainContainer}
        onPress={this.props.item.action}
      >
        <Text style={styles.text}>{this.props.item.title}</Text>
        <Image
          style={styles.image}
          source={
            this.props.item.image
              ? this.props.item.image
              : Images.greaterThanArrow
          }
          resizeMode="contain"
        />
      </TouchableOpacity>
    );
  }
}

SettingsListItem.propTypes = {
  item: PropTypes.shape({
    image: PropTypes.number,
    title: PropTypes.string.isRequired,
    action: PropTypes.func.isRequired,
  }).isRequired,
};

export default SettingsListItem;
