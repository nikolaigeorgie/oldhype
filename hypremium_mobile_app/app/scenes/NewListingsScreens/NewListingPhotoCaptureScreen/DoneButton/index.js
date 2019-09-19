import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import styles from './styles';
import { Images } from '../../../../themes';

class DoneButton extends Component {
  render() {
    return (
      <TouchableOpacity style={styles.doneButton} onPress={this.props.onPress}>
        <View style={styles.doneButtonContainer}>
          <Text style={styles.doneButtonText}>DONE</Text>
          <Image
            resizeMode="contain"
            style={styles.rightArrowIcon}
            source={Images.rightArrowIcon}
          />
        </View>
      </TouchableOpacity>
    );
  }
}

DoneButton.propTypes = {
  onPress: PropTypes.func.isRequired,
};

export default DoneButton;
