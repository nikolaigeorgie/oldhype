import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import SimpleLoaderSmall from '../../../Lottie/SimpleLoaderSmall/index';
import styles from './styles';

export default class SettingsModalButton extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        style={[styles.button, this.props.style]}
        onPress={this.props.onPress}
      >
        {!this.props.isLoading && (
          <Text style={[styles.text, this.props.textStyle]}>
            {this.props.buttonText}
          </Text>
        )}
        {this.props.isLoading && (
          <View style={styles.loadingContainer}>
            <SimpleLoaderSmall />
          </View>
        )}
      </TouchableOpacity>
    );
  }
}

SettingsModalButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  buttonText: PropTypes.string.isRequired,
  style: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string,
    PropTypes.objectOf(PropTypes.number),
  ]).isRequired,
  textStyle: PropTypes.oneOfType([PropTypes.number, PropTypes.object]),
  isLoading: PropTypes.bool,
};

SettingsModalButton.defaultProps = {
  isLoading: false,
  textStyle: {},
};
