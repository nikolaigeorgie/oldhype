import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Keyboard } from 'react-native';
import FlexibleTextInput from '../../../../components/Base/TextInputs/FlexibleTextInput/index';
import PickerButton from '../../../../components/Base/Buttons/PickerButton/index';
import Scaled from '../../../../themes/Scaled';
import styles from './styles';

const { height } = Scaled.screen;
const NUMBER_OF_BODY_LINES = height < 700 ? 2.5 : 3;

class SupportForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      subjectModalVisible: false,
    };

    this.showSubjectModal = this.showSubjectModal.bind(this);
    this.hideSubjectModal = this.hideSubjectModal.bind(this);
  }

  showSubjectModal() {
    this.setState({ subjectModalVisible: true });
    Keyboard.dismiss();
  }

  hideSubjectModal() {
    this.setState({ subjectModalVisible: false });
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.formContainer}>
          <PickerButton
            value={this.props.subject}
            showPicker={this.state.subjectModalVisible}
            onPress={this.showSubjectModal}
            onValueChange={this.props.onSubjectChange}
            onClose={this.hideSubjectModal}
            fontSize={Scaled.fontSize.h11}
          />
        </View>
        <View style={styles.formContainer}>
          <FlexibleTextInput
            isOrderNumber
            onChangeText={this.props.onOrderNumberChange}
            value={this.props.orderNumber}
            optional={this.props.subject !== 'Order Issue'}
            editable={this.props.orderNumberOptional}
            placeholder="Order Number"
            autoCorrect={false}
            autoCapitalize="characters"
            multiline={false}
            numberOfLines={1}
            maxLength={6}
          />
        </View>
        <View style={styles.formContainer}>
          <FlexibleTextInput
            value={this.props.body}
            onChangeText={this.props.onBodyChange}
            placeholder="What can we help you with?"
            characterCount
            numberOfLines={NUMBER_OF_BODY_LINES}
          />
        </View>
      </View>
    );
  }
}

SupportForm.propTypes = {
  subject: PropTypes.string.isRequired,
  onSubjectChange: PropTypes.func.isRequired,
  orderNumber: PropTypes.string.isRequired,
  orderNumberOptional: PropTypes.bool.isRequired,
  onOrderNumberChange: PropTypes.func.isRequired,
  body: PropTypes.string.isRequired,
  onBodyChange: PropTypes.func.isRequired,
};

export default SupportForm;
