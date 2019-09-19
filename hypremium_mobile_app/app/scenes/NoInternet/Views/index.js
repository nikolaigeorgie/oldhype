import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import * as Animatable from 'react-native-animatable';
import styles from './styles';

class NoInternetView extends PureComponent {
  render() {
    return (
      <Animatable.View
        style={styles.container}
        duration={500}
        ref={this.props.fadeViewRef}
      >
        <View style={styles.contentContainer}>
          <View style={styles.contentWrapper}>
            <Text style={styles.title}>No Connection</Text>
            <Text style={styles.subtitle}>
              Your internet connection is {'\n'} interrupted.
            </Text>
          </View>
        </View>
      </Animatable.View>
    );
  }
}

NoInternetView.propTypes = {
  fadeViewRef: PropTypes.func.isRequired,
};

export default NoInternetView;
