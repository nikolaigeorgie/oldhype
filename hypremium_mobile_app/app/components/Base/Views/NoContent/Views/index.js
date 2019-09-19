import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Image } from 'react-native';
import styles from './styles';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader';
import Colors from '../../../../../themes/Colors';
import ApplicationStyles from '../../../../../themes/ApplicationStyles';

class NoContentView extends PureComponent {
  renderNoResultsIconStyle() {
    if (this.props.isLarge) {
      return styles.noResultsIconLarge;
    }
    return styles.noResultsIcon;
  }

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
            this.renderNoResultsIconStyle(),
            {
              marginTop: this.props.marginTop,
            },
            this.props.isGrey && {
              tintColor: Colors.white,
              ...ApplicationStyles.baseBottomShadow,
            },
          ]}
          source={this.props.image}
        />
        <View style={styles.textContainer}>
          <Text
            style={
              this.props.isLarge
                ? styles.largeNoResultsText
                : styles.noResultsText
            }
          >
            {this.props.noResultsText}
          </Text>
        </View>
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
  loading: PropTypes.bool.isRequired,
  isLarge: PropTypes.bool.isRequired,
  isGrey: PropTypes.bool.isRequired,
};

export default NoContentView;
