import React, { PureComponent } from 'react';
import { View, Text, Animated } from 'react-native';
import PropTypes from 'prop-types';
import Modal from 'react-native-modal';
import GreenCheckAnimation from '../../../Lottie/GreenCheckAnimation';
import WhiteButton from '../../Buttons/WhiteButton/index';
import styles from './styles';

class TimeoutModal extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      showMain: true,
      action: '',
    };
    this.mainOpacity = new Animated.Value(1);
    this.checkOpacity = new Animated.Value(0);
    this.textAndButtonOpacity = new Animated.Value(0);
    this.relistPressed = this.relistPressed.bind(this);
    this.deactivatePressed = this.deactivatePressed.bind(this);
    this.fadeToSuccess = this.fadeToSuccess.bind(this);
  }

  fadeToSuccess(action) {
    Animated.timing(this.mainOpacity, {
      toValue: 0,
    }).start(() => {
      this.setState({ showMain: false, action });
      Animated.sequence([
        Animated.timing(this.checkOpacity, {
          toValue: 1,
        }),
        Animated.timing(this.textAndButtonOpacity, {
          toValue: 1,
          delay: 1000,
        }),
      ]).start();
    });
  }

  relistPressed() {
    this.fadeToSuccess('relisted');
    this.props.relistPressed();
  }

  deactivatePressed() {
    this.fadeToSuccess('moved to your drafts');
    this.props.deactivatePressed();
  }

  render() {
    const { showMain } = this.state;

    return (
      <Modal
        isVisible={this.props.isVisible}
        onBackdropPress={this.props.closeModal}
        animationIn="slideInUp"
        animationInTiming={500}
        animationOutTiming={500}
        style={styles.modalContainer}
        animationOut="slideOutDown"
      >
        <View style={styles.popupContainer}>
          {showMain ? (
            <Animated.View style={{ opacity: this.mainOpacity }}>
              <View style={styles.textContainer}>
                <Text style={styles.headerText}>
                  {this.props.failedToShip
                    ? 'You failed to ship.'
                    : 'Your listing has timed out.'}
                </Text>
                <Text style={styles.explanationText}>
                  {`${
                    this.props.failedToShip
                      ? 'You have been penalized 10 points, and in time, this can result in commission rate increases. '
                      : ''
                  }You can either re-list your product or deactivate the listing.`}
                </Text>
              </View>
              <View style={styles.buttonContainer}>
                <WhiteButton
                  text="RELIST"
                  onPress={this.relistPressed}
                  isLoading={this.props.relistLoading}
                  disabled={
                    this.props.deactivateLoading || this.props.relistLoading
                  }
                  widthPercentage="70%"
                  letterSpacing={2}
                />
                <WhiteButton
                  text="SAVE AS DRAFT"
                  onPress={this.deactivatePressed}
                  isLoading={this.props.deactivateLoading}
                  disabled={
                    this.props.deactivateLoading || this.props.relistLoading
                  }
                  widthPercentage="70%"
                  letterSpacing={2}
                />
              </View>
              <View style={{ flex: 2 }} />
            </Animated.View>
          ) : (
            <View style={styles.modalContainer}>
              <Animated.View
                style={[
                  styles.greenCheckContainer,
                  { opacity: this.checkOpacity },
                ]}
              >
                <GreenCheckAnimation />
              </Animated.View>
              <Animated.View
                style={[
                  styles.confirmationTextContainer,
                  { opacity: this.textAndButtonOpacity },
                ]}
              >
                <Text style={styles.headerText}>Success.</Text>
                <Text style={styles.explanationText}>
                  Your listing has been successfully {`${this.state.action}.`}
                </Text>
              </Animated.View>
              <Animated.View
                style={[
                  styles.successButtonContainer,
                  { opacity: this.textAndButtonOpacity },
                ]}
              >
                <WhiteButton
                  text="DONE"
                  onPress={this.props.closeModal}
                  widthPercentage="87.5%"
                  letterSpacing={2}
                />
              </Animated.View>
            </View>
          )}
        </View>
      </Modal>
    );
  }
}

TimeoutModal.propTypes = {
  isVisible: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  relistPressed: PropTypes.func.isRequired,
  deactivatePressed: PropTypes.func.isRequired,
  relistLoading: PropTypes.bool.isRequired,
  deactivateLoading: PropTypes.bool.isRequired,
  failedToShip: PropTypes.bool.isRequired,
};

export default TimeoutModal;
