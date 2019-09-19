import React, { PureComponent } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import LinearGradient from 'react-native-linear-gradient';
import { Scaled } from '../../../../../../themes';
import styles from './styles';

class SellerSwiperButtonView extends PureComponent {
  render() {
    const { onPress, buttonText, isHigherPositioned } = this.props;
    const { height } = Scaled.screen;
    return (
      <TouchableOpacity
        style={[
          styles.buttonContainer,
          {
            bottom: isHigherPositioned ? height * 0.15 : height / 9,
          },
        ]}
        onPress={onPress}
      >
        <LinearGradient
          start={{ x: 0, y: 1 }}
          end={{ x: 1, y: 0 }}
          colors={['#6E7FF3', '#3D4E81']}
          style={styles.button}
        >
          <Text style={styles.buttonText}>{buttonText}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }
}

SellerSwiperButtonView.propTypes = {
  onPress: PropTypes.func.isRequired,
  buttonText: PropTypes.string.isRequired,
  isHigherPositioned: PropTypes.bool.isRequired,
};

export default SellerSwiperButtonView;
