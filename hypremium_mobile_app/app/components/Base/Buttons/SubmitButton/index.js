import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Text, View } from 'react-native';
import styles from './styles';

class SubjectPickerButton extends Component {
  render() {
    return (
      <View>
        <TouchableOpacity style={styles.container} onPress={this.props.onPress}>
          <Text style={styles.text}>Submit</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

SubjectPickerButton.propTypes = {
  onPress: PropTypes.func.isRequired,
};

export default SubjectPickerButton;
