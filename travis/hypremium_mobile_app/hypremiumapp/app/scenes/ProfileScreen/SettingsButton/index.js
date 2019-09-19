import React, { PureComponent } from 'react';
import { TouchableOpacity, Image } from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../themes/Images';
import styles from './styles';

class SettingsButton extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        style={styles.viewContainer}
        onPress={this.props.onPress}
      >
        <Image
          source={Images.settingsIcon}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>
    );
  }
}

SettingsButton.propTypes = {
  onPress: PropTypes.func.isRequired,
};

export default SettingsButton;
