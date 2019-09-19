import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View, Animated } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import SpinningCircleLoader from '../../../../../components/Lottie/SpinningCircleLoader';

class WalletCard extends PureComponent {
  constructor(props) {
    super(props);
    this.onPress = this.onPress.bind(this);
  }

  onPress() {
    const { onPress, onPressParams } = this.props;
    return onPress(
      onPressParams[0],
      onPressParams[1],
      onPressParams[2],
      onPressParams[3],
      onPressParams[4],
    );
  }

  renderHeader() {
    if (this.props.headerCount.length > 10000) {
      return '9999+';
    }
    return this.props.headerCount;
  }

  renderHeaderCount() {
    if (this.props.loading) {
      return (
        <View style={styles.loaderContainer}>
          <SpinningCircleLoader isDark />
        </View>
      );
    }
    return <Text style={styles.headerCount}>{this.renderHeader()}</Text>;
  }

  render() {
    return (
      <Animated.View
        style={[
          styles.tabView,
          {
            flex: this.props.flex,
            marginHorizontal: this.props.marginHorizontal,
          },
        ]}
      >
        <View style={styles.wrapper}>
          <Animated.View
            style={[styles.fadeView, { opacity: this.props.opacity }]}
          />
          <View style={styles.contentContainer}>
            <TouchableOpacity onPress={this.onPress} style={styles.header}>
              <View style={styles.headerContainer}>
                {this.renderHeaderCount()}
              </View>
              <View style={styles.headerTitleContainer}>
                <Text style={styles.headerTitle}>{this.props.headerTitle}</Text>
              </View>
              <View
                style={[
                  styles.headerStatusCircle,
                  { backgroundColor: this.props.headerColor },
                ]}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={[
            styles.itemsContainer,
            { marginTop: this.props.extraMarginTop ? 50 : 0 },
          ]}
        >
          {this.props.children}
        </View>
      </Animated.View>
    );
  }
}

WalletCard.propTypes = {
  headerCount: PropTypes.number.isRequired,
  headerTitle: PropTypes.string.isRequired,
  headerColor: PropTypes.string.isRequired,
  flex: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  children: PropTypes.node.isRequired,
  onPress: PropTypes.func.isRequired,
  marginHorizontal: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.shape({
      _value: PropTypes.number,
    }),
  ]).isRequired,
  extraMarginTop: PropTypes.bool,
  loading: PropTypes.bool.isRequired,
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  onPressParams: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.arrayOf(PropTypes.number.isRequired),
      PropTypes.number,
    ]).isRequired,
  ).isRequired,
};

WalletCard.defaultProps = {
  extraMarginTop: false,
};

export default WalletCard;
