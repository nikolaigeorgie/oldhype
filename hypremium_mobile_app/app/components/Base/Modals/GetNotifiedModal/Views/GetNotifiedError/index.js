import React, { PureComponent } from 'react';
import { View, Animated, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../../../themes';
import styles from './styles';

class GetNotifiedSuccess extends PureComponent {
  render() {
    return (
      <Animated.View
        style={[
          styles.container,
          {
            opacity: this.props.opacity,
            zIndex: this.props.zIndex,
          },
        ]}
      >
        <Image style={styles.errorImage} source={Images.redXIcon} />

        <View style={styles.textContainer}>
          <Text style={styles.headerText}>Error.</Text>
          <Text style={styles.explanationText}>Please try again.</Text>
        </View>
      </Animated.View>
    );
  }
}

GetNotifiedSuccess.propTypes = {
  closeModal: PropTypes.func.isRequired,
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  zIndex: PropTypes.number.isRequired,
};

export default GetNotifiedSuccess;
