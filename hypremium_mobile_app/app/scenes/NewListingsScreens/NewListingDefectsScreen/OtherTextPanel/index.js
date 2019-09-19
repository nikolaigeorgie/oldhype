import React, { PureComponent } from 'react';
import { Text, TextInput } from 'react-native';
import PropTypes from 'prop-types';
import WhiteButton from '../../../../components/Base/Buttons/WhiteButton';
import BottomPanel from '../../../../components/Base/Modals/BottomPanel';
import styles from './styles';

class OtherTextPanel extends PureComponent {
  render() {
    const maxLength = 200;
    return (
      <BottomPanel
        modalVisibility={this.props.modalVisibility}
        closeModal={this.props.closeModal}
        modalHeight="80%"
      >
        <TextInput
          style={styles.otherTextInput}
          onChangeText={this.props.onChangeText}
          value={this.props.otherText}
          placeholder="Description of the defect(s)"
          maxLength={maxLength}
          multiline
        />
        <Text style={styles.charactersRemainingText}>
          {maxLength - this.props.otherText.length} characters remaining
        </Text>
        <WhiteButton
          text={this.props.isEnabled ? 'Disable' : 'Submit'}
          onPress={this.props.onSubmitPress}
        />
      </BottomPanel>
    );
  }
}

OtherTextPanel.propTypes = {
  onChangeText: PropTypes.func.isRequired,
  otherText: PropTypes.string.isRequired,
  onSubmitPress: PropTypes.func.isRequired,
  modalVisibility: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  isEnabled: PropTypes.bool.isRequired,
};

export default OtherTextPanel;
