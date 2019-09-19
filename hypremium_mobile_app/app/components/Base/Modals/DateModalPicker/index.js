import React, { Component } from 'react';
import { DatePickerIOS, TouchableOpacity, View, Text } from 'react-native';
import PropTypes from 'prop-types';
import BottomPanel from '../BottomPanel/index';
import styles from './styles';

class DateModalPicker extends Component {
  render() {
    const { maximumDate, minimumDate } = this.props;

    return (
      <BottomPanel
        modalVisibility={this.props.showPicker}
        modalHeight="35%"
        closeModal={this.props.onClose}
      >
        <View style={styles.container}>
          <View style={styles.closeButtonContainer}>
            <TouchableOpacity
              onPress={() => this.props.onClose()}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>Select</Text>
            </TouchableOpacity>
          </View>
          <DatePickerIOS
            date={this.props.date}
            style={styles.datePicker}
            mode="date"
            maximumDate={maximumDate}
            minimumDate={minimumDate}
            onDateChange={this.props.onValueChange}
          />
        </View>
      </BottomPanel>
    );
  }
}

DateModalPicker.propTypes = {
  onValueChange: PropTypes.func.isRequired,
  date: PropTypes.instanceOf(Date).isRequired,
  onClose: PropTypes.func.isRequired,
  showPicker: PropTypes.bool.isRequired,
  maximumDate: PropTypes.instanceOf(Date).isRequired,
  minimumDate: PropTypes.instanceOf(Date).isRequired,
};

export default DateModalPicker;
