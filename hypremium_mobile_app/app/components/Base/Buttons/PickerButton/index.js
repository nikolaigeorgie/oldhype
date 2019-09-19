import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import ModalPicker from '../../Modals/ModalPicker/index';
import Fixtures from '../../../../lib/utils/Fixtures';
import { Images, Scaled } from '../../../../themes';
import styles from './styles';

class PickerButton extends PureComponent {
  getSubjectColor() {
    return this.subjectIsEmpty() ? 'rgba(0, 0, 0, 0.2)' : '#4A4A4A';
  }

  getSubjectContents() {
    return this.subjectIsEmpty()
      ? `${this.props.placeholder}`
      : this.props.value;
  }

  subjectIsEmpty() {
    return !this.props.value || this.props.value === 'Choose One';
  }

  render() {
    const { isGenderSelection, fontSize } = this.props;
    return (
      <View>
        <TouchableOpacity
          style={
            this.props.matchMaterialLook
              ? styles.materialContainer
              : styles.container
          }
          onPress={this.props.onPress}
        >
          <Text
            style={[
              { fontSize },
              this.props.matchMaterialLook ? styles.materialText : styles.text,
              { color: this.getSubjectColor() },
            ]}
          >
            {this.getSubjectContents()}
          </Text>
          {this.subjectIsEmpty() && (
            <View style={styles.downArrowContainer}>
              <Image
                source={Images.downArrow}
                style={[
                  styles.downArrow,
                  {
                    right: isGenderSelection
                      ? Scaled.screen.width * 0.05
                      : Scaled.screen.width * 0.2,
                  },
                ]}
                resizeMode="contain"
              />
            </View>
          )}
        </TouchableOpacity>
        <ModalPicker
          selectedValue={this.props.value}
          onValueChange={this.props.onValueChange}
          onClose={this.props.onClose}
          showPicker={this.props.showPicker}
          fixtures={this.props.fixtures}
          submitButtonText="Done"
          onBackDropPress={this.props.onClose}
        />
      </View>
    );
  }
}

PickerButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  onValueChange: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  showPicker: PropTypes.bool.isRequired,
  fixtures: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      value: PropTypes.string,
      label: PropTypes.string,
    }),
  ),
  placeholder: PropTypes.string,
  matchMaterialLook: PropTypes.bool,
  isGenderSelection: PropTypes.bool,
  fontSize: PropTypes.number,
};

PickerButton.defaultProps = {
  fixtures: Fixtures.getContactUsSubjects(),
  placeholder: 'Subject',
  matchMaterialLook: false,
  isGenderSelection: false,
  fontSize: 15,
};

export default PickerButton;
