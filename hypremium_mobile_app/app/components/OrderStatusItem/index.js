import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Image } from 'react-native';
import styles from './styles';
import Images from '../../themes/Images';

class OrderStatusItem extends PureComponent {
  render() {
    if (this.props.isFilled) {
      return (
        <View>
          <View style={styles.statusInfo}>
            <Text style={styles.statusText}>{this.props.statusText}</Text>
            <Text style={styles.statusDate}>{this.props.statusDate}</Text>
          </View>
          <View style={styles.circleContainer}>
            {!this.props.failure ? (
              <Text style={styles.activatedIcon}>✓</Text>
            ) : (
              <Image
                source={Images.redXIcon2}
                style={styles.redX}
                resizeMode="contain"
              />
            )}
          </View>
        </View>
      );
    }

    return (
      <View>
        <View style={styles.statusInfo}>
          <Text style={styles.statusTextDeactivated}>
            {this.props.statusText}
          </Text>
          <Text style={styles.statusDateDeactivated}>
            {this.props.statusDate}
          </Text>
        </View>
        <View style={styles.circleContainer}>
          <Text style={styles.deactivatedIcon}>●</Text>
        </View>
      </View>
    );
  }
}

OrderStatusItem.propTypes = {
  isFilled: PropTypes.bool.isRequired,
  statusDate: PropTypes.string,
  statusText: PropTypes.string,
  failure: PropTypes.bool,
};

OrderStatusItem.defaultProps = {
  statusDate: '',
  statusText: '',
  failure: false,
};

export default OrderStatusItem;
