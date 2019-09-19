import React, { Component } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../../themes/Images';
import styles from './styles';

class AddAccountButton extends Component {
  render() {
    const { title, onCardPress } = this.props;
    return (
      <View style={styles.containerView}>
        <TouchableOpacity style={styles.buttonContainer} onPress={onCardPress}>
          <View style={styles.leftDetails}>
            <Image
              source={Images.plusIcon}
              style={styles.image}
              resizeMode="contain"
            />
            <Text style={styles.detailsText}>{title}</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }
}

AddAccountButton.propTypes = {
  title: PropTypes.string.isRequired,
  onCardPress: PropTypes.func.isRequired,
};

export default AddAccountButton;
