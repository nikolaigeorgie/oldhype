import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Text, View, Image, Dimensions } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import BottomPanel from '../BottomPanel/index';
import { Images } from '../../../../themes/index';
import styles from './styles';
import MaterialTextField from '../../../../components/Base/TextInputs/MaterialTextField';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const MODAL_HEIGHT = ifIphoneX(SCREEN_HEIGHT / 2 + 20) || SCREEN_HEIGHT / 2;
const CLOSE_DELAY_ON_SUBMIT = 500;

class CouponModal extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isValid: false,
      isSubmitted: false,
      code: '',
    };
    this.verifyCode = this.verifyCode.bind(this);
    this.onChangeText = this.onChangeText.bind(this);
    this.onModalHide = this.onModalHide.bind(this);
  }

  onModalHide() {
    this.setState({
      isValid: false,
      isSubmitted: false,
      code: '',
    });
  }

  async verifyCode() {
    // TODO perform api call
    // const { dispatch } = this.props;
    // try {
    //   this.setState({ loading: true })
    //   const response = dispatch(verifyCode(this.state.code))
    //   this.setState({ loading: false })
    // } catch(err) {
    //   dispatch(reportError(err));
    // }
    this.setState({ isSubmitted: true, isValid: true });
    setTimeout(() => {
      this.props.closeModal();
    }, CLOSE_DELAY_ON_SUBMIT);
  }

  onChangeText(text) {
    this.setState({ code: text });
  }

  renderInputsAndStatus() {
    const { code, isSubmitted, isValid } = this.state;

    if (!isSubmitted) {
      return (
        <View style={styles.container}>
          <Text style={styles.descriptionText}>Enter Code</Text>
          <View style={styles.textInputContainer}>
            <MaterialTextField
              autoFocus
              returnKeyType="done"
              onSubmitEditing={this.verifyCode}
              autoCorrect={false}
              value={this.state.code}
              maxLength={6}
              onChangeText={this.onChangeText}
            />
          </View>
        </View>
      );
    }

    if (isValid) {
      return (
        <View style={styles.container}>
          <Image style={styles.image} source={Images.redXIcon} />
          <View style={styles.textInputContainer}>
            <Text
              style={styles.confirmationText}
            >{`Invalid code ${code}`}</Text>
          </View>
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <Image style={styles.image} source={Images.closeIcon} />
        <View style={styles.textInputContainer}>
          <Text style={styles.confirmationText}>{`Code ${code} Verified`}</Text>
        </View>
      </View>
    );
  }

  render() {
    return (
      <BottomPanel
        modalVisibility={this.props.modalVisibility}
        modalHeight={MODAL_HEIGHT}
        closeModal={this.props.closeModal}
        onModalHide={this.onModalHide}
      >
        {this.renderInputsAndStatus()}
      </BottomPanel>
    );
  }
}

CouponModal.propTypes = {
  modalVisibility: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
};

export default CouponModal;
