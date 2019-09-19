import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Text, Image } from 'react-native';
import Images from '../../../../themes/Images';
import styles from './styles';

class SortButton extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        onPress={this.props.onPress}
        hitSlop={{ top: 40, bottom: 5, left: 30, right: 30 }}
        style={styles.sortContainer}
      >
        <Text style={styles.filterText}>{this.props.filterText}</Text>
        <Image
          source={Images.downArrow}
          style={styles.downArrow}
          resizeMode="contain"
        />
      </TouchableOpacity>
    );
  }
}

SortButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  filterText: PropTypes.string.isRequired,
};

export default SortButton;
