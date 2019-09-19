import React, { Component } from 'react';
import { InteractionManager, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { getDeviceModel } from '../../../lib/utils/DeviceUtils';
import styles from './styles';
import Colors from '../../../themes/Colors';

const TIER_FIVE_POINTS = 500;
const PERCENT = 100;

const animationTimeHelper = points => {
  if (points < 20) {
    return 500;
  } else if (points < 100) {
    return 800;
  } else if (points < 300) {
    return 1400;
  }
  return 2000;
};

const circleSize = () => {
  const device = getDeviceModel();
  return device === 'iPhone SE' ? 140 : 175;
};

class CircularProgressWithText extends Component {
  constructor(props) {
    super(props);

    this.state = {
      sellerPoints: 0,
    };

    this.updateData = this.updateData.bind(this);
  }

  componentDidMount() {
    InteractionManager.runAfterInteractions(() => {
      this.updateData();
    });
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.sellerPoints !== prevState.sellerPoints) {
      return {
        sellerPoints: nextProps.sellerPoints,
      };
    }
    return null;
  }

  updateData() {
    this.setState({ sellerPoints: this.props.sellerPoints });
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <AnimatedCircularProgress
          size={circleSize()}
          width={6}
          duration={animationTimeHelper(this.state.sellerPoints)}
          fill={(this.state.sellerPoints / TIER_FIVE_POINTS) * PERCENT}
          tintColor={Colors.green}
          rotation={0}
          backgroundColor={Colors.HMediumGray}
        >
          {fill => (
            <View style={styles.innerCircleContainer}>
              <Text style={styles.labelText}>{this.props.label}</Text>
              <Text
                style={styles.percentageText}
                adjustsFontSizeToFit
                numberOfLines={1}
              >
                {`${Math.round((fill * TIER_FIVE_POINTS) / PERCENT)}`}
              </Text>
            </View>
          )}
        </AnimatedCircularProgress>
      </View>
    );
  }
}

CircularProgressWithText.propTypes = {
  sellerPoints: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
};

export default CircularProgressWithText;
