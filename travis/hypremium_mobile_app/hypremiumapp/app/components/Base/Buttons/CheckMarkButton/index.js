import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../../themes/Images';
import styles from './styles';

class CheckMarkButton extends PureComponent {
  render() {
    return (
      <View style={styles.containerView}>
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={this.props.onPress}
        >
          <Text
            style={[
              styles.text,
              { color: this.props.isSelected ? '#000' : '#aaa' },
            ]}
          >
            {this.props.text}
          </Text>
          <View style={styles.checkMarkHolder}>
            {this.props.isSelected && (
              <Image
                source={Images.greenCheckMark}
                style={styles.checkMarkImage}
                resizeMode="contain"
              />
            )}
          </View>
        </TouchableOpacity>
      </View>
    );
  }
}

CheckMarkButton.propTypes = {
  text: PropTypes.string.isRequired,
  isSelected: PropTypes.bool.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default CheckMarkButton;
