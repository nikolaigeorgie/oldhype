import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Image } from 'react-native';
import styles from './styles';

class BackButton extends Component {
  render() {
    return (
      <TouchableOpacity
        onPress={this.props.onPress}
        hitSlop={{ top: 25, bottom: 25, left: 25, right: 25 }}
        style={styles.backButton}
      >
        <Image
          source={this.props.image}
          style={{ height: 20, width: 20 }}
          resizeMode="contain"
        />
      </TouchableOpacity>
    );
  }
}

BackButton.propTypes = {
  image: PropTypes.number.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default BackButton;
