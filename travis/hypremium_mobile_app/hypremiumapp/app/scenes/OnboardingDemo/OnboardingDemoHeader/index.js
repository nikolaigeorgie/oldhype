import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, TouchableOpacity, Text } from 'react-native';
import styles from './styles';

class OnboardingDemoHeader extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.logo}>Hypremium.</Text>
        <TouchableOpacity
          onPress={this.props.onPress}
          hitSlop={{
            top: 20,
            bottom: 20,
            left: 20,
            right: 20,
          }}
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

OnboardingDemoHeader.propTypes = {
  onPress: PropTypes.func.isRequired,
};

export default OnboardingDemoHeader;
