import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Image } from 'react-native';
import styles from './styles';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader';

class NoContentView extends PureComponent {
  renderContent() {
    if (this.props.loading) {
      return (
        <View
          style={[
            styles.animationContainer,
            { marginTop: this.props.marginTop },
          ]}
        >
          <SpinningCircleLoader isDark />
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <Image
          resizeMode="contain"
          style={[
            styles.noResultsIcon,
            {
              tintColor: this.props.tintColor,
              marginTop: this.props.marginTop,
            },
          ]}
          source={this.props.image}
        />
        <Text style={styles.noResultsText}>{this.props.noResultsText}</Text>
      </View>
    );
  }
  render() {
    return (
      <View style={styles.noResultsContainer}>{this.renderContent()}</View>
    );
  }
}

NoContentView.propTypes = {
  noResultsText: PropTypes.string.isRequired,
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  image: PropTypes.number.isRequired,
  tintColor: PropTypes.string.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default NoContentView;
