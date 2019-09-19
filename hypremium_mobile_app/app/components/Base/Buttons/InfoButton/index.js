import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Image } from 'react-native';
import { Images } from '../../../../themes';
import styles from './styles';

class InfoButton extends PureComponent {
  render() {
    return (
      <TouchableOpacity style={styles.button} onPress={this.props.onPress}>
        <Image source={Images.infoOutlineIcon} style={styles.image} />
      </TouchableOpacity>
    );
  }
}

InfoButton.propTypes = {
  onPress: PropTypes.func.isRequired,
};

export default InfoButton;
