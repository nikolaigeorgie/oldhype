import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Animated } from 'react-native';
import { Images } from '../../../themes';
import styles from './styles';

class FavoriteTapAnimationView extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <Animated.Image
          style={[
            styles.animation,
            {
              opacity: this.props.opacity,
            },
          ]}
          source={Images.heartFilledIcon}
        />
      </View>
    );
  }
}

FavoriteTapAnimationView.propTypes = {
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};

export default FavoriteTapAnimationView;
