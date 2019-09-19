import React, { Component } from 'react';
import { Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../themes';

import styles from './styles';

class HorizontalThreePointProgressScreen extends Component {
  render() {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.sectionContainer}>
          <View
            style={[
              styles.circle,
              !this.props.firstCompleted && styles.inActiveCircle,
              this.props.firstCompleted &&
                this.props.shippingRejected &&
                styles.failedCircle,
            ]}
          >
            {this.props.firstCompleted ? (
              <Image
                source={
                  this.props.shippingRejected
                    ? Images.redXIcon2
                    : Images.readCheck
                }
                style={styles.checkMark}
                resizeMode="contain"
              />
            ) : (
              <Text style={styles.circleText}>1</Text>
            )}
          </View>
          <Text
            style={[
              styles.labelText,
              !this.props.firstCompleted && styles.labelDisabled,
            ]}
          >
            {this.props.firstLabel}
          </Text>
          <View style={styles.horizontalLine} />
        </View>
        <View style={styles.sectionContainer}>
          <View
            style={[
              styles.circle,
              !this.props.secondCompleted && styles.inActiveCircle,
              this.props.secondCompleted &&
                this.props.authenticationRejected &&
                styles.failedCircle,
            ]}
          >
            {this.props.secondCompleted ? (
              <Image
                source={
                  this.props.authenticationRejected
                    ? Images.redXIcon2
                    : Images.readCheck
                }
                style={styles.checkMark}
                resizeMode="contain"
              />
            ) : (
              <Text style={styles.circleText}>2</Text>
            )}
          </View>
          <Text
            style={[
              styles.labelText,
              !this.props.secondCompleted && styles.labelDisabled,
            ]}
          >
            {this.props.secondLabel}
          </Text>
          <View style={styles.horizontalLine} />
        </View>
        <View style={styles.sectionContainer}>
          <View
            style={[
              styles.circle,
              !this.props.thirdCompleted && styles.inActiveCircle,
              this.props.thirdCompleted &&
                this.props.deliveryFailed &&
                styles.failedCircle,
            ]}
          >
            {this.props.thirdCompleted ? (
              <Image
                source={
                  this.props.deliveryFailed
                    ? Images.redXIcon2
                    : Images.readCheck
                }
                style={styles.checkMark}
                resizeMode="contain"
              />
            ) : (
              <Text style={styles.circleText}>3</Text>
            )}
          </View>
          <Text
            style={[
              styles.labelText,
              !this.props.thirdCompleted && styles.labelDisabled,
            ]}
          >
            {this.props.thirdLabel}
          </Text>
        </View>
      </View>
    );
  }
}

HorizontalThreePointProgressScreen.propTypes = {
  firstLabel: PropTypes.string.isRequired,
  secondLabel: PropTypes.string.isRequired,
  thirdLabel: PropTypes.string.isRequired,
  firstCompleted: PropTypes.bool.isRequired,
  secondCompleted: PropTypes.bool.isRequired,
  thirdCompleted: PropTypes.bool.isRequired,
  authenticationRejected: PropTypes.bool.isRequired,
  shippingRejected: PropTypes.bool.isRequired,
  deliveryFailed: PropTypes.bool.isRequired,
};

export default HorizontalThreePointProgressScreen;
