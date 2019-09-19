import React, { PureComponent } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import LinearGradient from 'react-native-linear-gradient';
import { Scaled } from '../../../../../../themes';
import styles from './styles';

class SellerSwiperButtonView extends PureComponent {
  render() {
    const { onPress, hasTabBar, buttonText } = this.props;

    return (
      <TouchableOpacity
        style={[
          styles.buttonContainer,
          {
            bottom: hasTabBar
              ? Scaled.screen.height / 5.3
              : Scaled.screen.height / 9,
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
  hasTabBar: PropTypes.bool.isRequired,
  buttonText: PropTypes.string.isRequired,
};

export default SellerSwiperButtonView;
