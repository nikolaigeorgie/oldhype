import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class TrackingNumberButton extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        style={styles.containerView}
        onPress={this.props.onPress}
      >
        <View style={styles.textContainer}>
          <Text
            adjustsFontSizeToFit
            minimumFontScale={0.9}
            style={styles.text}
            numberOfLines={1}
          >
            {`#${this.props.text}`}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }
}

TrackingNumberButton.propTypes = {
  text: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default TrackingNumberButton;
