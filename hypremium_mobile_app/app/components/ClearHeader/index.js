import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import LinearGradient from 'react-native-linear-gradient';
import styles from './styles';
import Divider from '../Base/Views/Divider';
import { ApplicationStyles } from '../../themes';

class ClearHeader extends PureComponent {
  renderShadow() {
    if (this.props.shadowVisible) {
      return { ...ApplicationStyles.barShadow };
    }
    return {};
  }

  render() {
    const { isDark } = this.props;
    return (
      <Animated.View
        style={[
          styles.animatedTopContainer,
          {
            height: this.props.animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: ['20%', '19%'],
              extrapolate: 'clamp',
            }),
          },
          {
            backgroundColor: isDark
              ? 'rgba(0,0,0, 0)'
              : 'rgba(255,255,255, 0.8)',
            top: 0,
          },
          this.renderShadow(),
        ]}
      >
        <LinearGradient
          colors={
            !isDark
              ? [
                  'rgba(255,255,255, 1)',
                  'rgba(255,255,255, 1)',
                  'rgba(255,255,255, 1)',
                  'rgba(255,255,255, 0.8)',
                  'rgba(255,255,255, 0)',
                ]
              : ['rgba(0,0,0, 0)']
          }
          style={styles.gradient}
        >
          <Animated.View
            style={{
              marginTop: this.props.topOffset,
              height: this.props.height,
            }}
          >
            {this.props.children}
          </Animated.View>
        </LinearGradient>
        {this.props.showDivider && <Divider marginVertical={0} />}
      </Animated.View>
    );
  }
}

ClearHeader.propTypes = {
  animatedValue: PropTypes.shape({
    _value: PropTypes.number.isRequired,
    interpolate: PropTypes.func.isRequired,
  }),
  shadowVisible: PropTypes.bool,
  topOffset: PropTypes.oneOfType([
    PropTypes.shape({
      _value: PropTypes.number,
    }),
    PropTypes.number,
    PropTypes.string,
  ]),
  showDivider: PropTypes.bool,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  isDark: PropTypes.bool,
  height: PropTypes.number,
};

ClearHeader.defaultProps = {
  topOffset: 0,
  shadowVisible: false,
  isDark: false,
  height: null,
  showDivider: false,
  animatedValue: { _value: 0, interpolate: () => {} },
};

export default ClearHeader;
