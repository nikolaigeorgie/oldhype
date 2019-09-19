import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import SpinningCircleLoader from '../../SpinningCircleLoader';
import styles from './styles';

class FullScreenSpinningLoader extends Component {
  render() {
    const { isLight } = this.props;

    if (!this.props.isVisible) {
      return <View />;
    }
    return (
      <View
        style={[
          styles.mainContainer,
          isLight && { backgroundColor: 'transparent' },
        ]}
      >
        <View style={styles.loaderContainer}>
          {this.props.showLoader && (
            <SpinningCircleLoader autoPlay={false} isDark={isLight} />
          )}
        </View>
      </View>
    );
  }
}

FullScreenSpinningLoader.propTypes = {
  isVisible: PropTypes.bool,
  showLoader: PropTypes.bool,
  isLight: PropTypes.bool,
};

FullScreenSpinningLoader.defaultProps = {
  isVisible: true,
  showLoader: true,
  isLight: false,
};

export default FullScreenSpinningLoader;
