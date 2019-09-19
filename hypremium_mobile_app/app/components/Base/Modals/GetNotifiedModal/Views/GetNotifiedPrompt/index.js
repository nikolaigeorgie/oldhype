import React, { PureComponent } from 'react';
import { View, Text, Animated, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import { Colors } from '../../../../../../themes';
import SizesList from '../../../../Lists/SizesList';
import styles from './styles';

class GetNotifiedPrompt extends PureComponent {
  render() {
    return (
      <Animated.View
        style={[styles.container, { opacity: this.props.opacity }]}
      >
        <View style={styles.doneContainer}>
          <TouchableOpacity
            onPress={this.props.confirmNotifications}
            disabled={this.props.isDisabled}
          >
            <Text
              style={[
                styles.doneText,
                {
                  color: this.props.isDisabled
                    ? Colors.HMediumGray
                    : Colors.black,
                },
              ]}
            >
              Confirm
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.contentTextContainer}>
          <Text style={styles.getNotifiedText}>Get Notified</Text>
          <Text style={styles.descriptionText}>
            {'You will be notified once this size \n will be available.'}
          </Text>
        </View>
        <View style={styles.sizeListContainer}>
          <SizesList
            headerText="Size"
            data={this.props.data}
            onChange={this.props.updateSize}
            getNotified
            filterType="clothingSizes"
            mySize
          />
        </View>
      </Animated.View>
    );
  }
}
GetNotifiedPrompt.propTypes = {
  confirmNotifications: PropTypes.func.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string.isRequired,
      listings: PropTypes.arrayOf(
        PropTypes.shape({
          asking_price: PropTypes.number,
        }),
      ),
    }),
  ),
  updateSize: PropTypes.func.isRequired,
  opacity: PropTypes.shape({
    _value: PropTypes.number,
  }).isRequired,
  isDisabled: PropTypes.bool.isRequired,
};

GetNotifiedPrompt.defaultProps = {
  data: [],
};

export default GetNotifiedPrompt;
