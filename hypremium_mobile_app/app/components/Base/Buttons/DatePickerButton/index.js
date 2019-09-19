import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import DateModalPicker from '../../Modals/DateModalPicker';
import { Images, Scaled } from '../../../../themes';
import styles from './styles';

const currentDate = new Date();
const startDate = new Date(
  currentDate.setFullYear(currentDate.getFullYear() - 13),
);

class DatePickerButton extends PureComponent {
  getSubjectColor() {
    return this.props.date ? '#4A4A4A' : 'rgba(0, 0, 0, 0.2)';
  }

  getSubjectContents() {
    return this.props.date ? this.formatDate() : this.props.placeholder;
  }

  formatDate() {
    const { date } = this.props;
    return moment(date).format('MMMM Do, YYYY');
  }

  render() {
    return (
      <View>
        <TouchableOpacity style={styles.container} onPress={this.props.onPress}>
          <Text style={[styles.text, { color: this.getSubjectColor() }]}>
            {this.getSubjectContents()}
          </Text>
          {!this.props.date && (
            <View style={styles.downArrowContainer}>
              <Image
                source={Images.downArrow}
                style={[
                  styles.downArrow,
                  {
                    right: Scaled.screen.width * 0.05,
                  },
                ]}
                resizeMode="contain"
              />
            </View>
          )}
        </TouchableOpacity>
        <DateModalPicker
          date={this.props.date || startDate}
          onValueChange={this.props.onValueChange}
          showPicker={this.props.showPicker}
          onClose={this.props.onClose}
          maximumDate={this.props.maximumDate}
          minimumDate={this.props.minimumDate}
        />
      </View>
    );
  }
}

DatePickerButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  date: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)])
    .isRequired,
  onValueChange: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  showPicker: PropTypes.bool.isRequired,
  placeholder: PropTypes.string.isRequired,
  maximumDate: PropTypes.instanceOf(Date).isRequired,
  minimumDate: PropTypes.instanceOf(Date).isRequired,
};

export default DatePickerButton;
