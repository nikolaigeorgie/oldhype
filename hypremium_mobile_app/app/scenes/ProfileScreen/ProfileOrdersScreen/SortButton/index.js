import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Text, Image } from 'react-native';
import { Images } from '../../../../themes';
import styles from './styles';

class SortButton extends PureComponent {
  render() {
    return (
      <TouchableOpacity style={styles.container} onPress={this.props.onPress}>
        <Text style={styles.sortText}>Sort</Text>
        <Image
          resizeMode="contain"
          style={styles.image}
          source={Images.downArrow}
        />
      </TouchableOpacity>
    );
  }
}

SortButton.propTypes = {
  onPress: PropTypes.func.isRequired,
};

export default SortButton;
