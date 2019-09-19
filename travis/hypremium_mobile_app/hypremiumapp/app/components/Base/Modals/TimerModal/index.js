import React, { Component } from 'react';
import { View, Animated } from 'react-native';
import Modal from 'react-native-modal';
import PropTypes from 'prop-types';
import TimerModalPrompt from './TimerModalPrompt/index';
import TimerModalStatus from './TimerModalStatus/index';
import CountdownTimer from '../../CountDownTimer/index';
import styles from './styles';

const SHOW_BODY_DELAY = 1000;

class TimerModal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showMainContainer: true,
      timerZIndex: 10,
    };

    this.mainOpacity = new Animated.Value(1);
    this.successCheckOpacity = new Animated.Value(0);
    this.successBodyOpacity = new Animated.Value(0);

    this.updateStatus = this.updateStatus.bind(this);
  }

  updateStatus(status) {
    if (status === 'confirmPressed') {
      this.props.confirmPressed();
      Animated.timing(this.mainOpacity, {
        toValue: 0,
      }).start(() => {
        this.setState({ showMainContainer: false, timerZIndex: -10 });
        Animated.sequence([
          Animated.timing(this.successCheckOpacity, {
            toValue: 1,
          }),
          Animated.timing(this.successBodyOpacity, {
            toValue: 1,
            delay: SHOW_BODY_DELAY,
          }),
        ]).start();
      });
    } else {
      this.props.shippingLabelPressed();
    }
  }

  render() {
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
          {this.state.showMainContainer ? (
            <Animated.View style={{ flex: 1, opacity: this.mainOpacity }}>
              <TimerModalPrompt
                image={this.props.image}
                headerText={this.props.headerText}
                confirmPressed={() => this.updateStatus('confirmPressed')}
                shippingLabelPressed={() =>
                  this.updateStatus('shippingLabelPressed')
                }
                confirmIsLoading={this.props.confirmIsLoading}
                explanationText={this.props.explanationText}
              />
            </Animated.View>
          ) : (
            <TimerModalStatus
              headerText={this.props.confirmedHeaderText}
              explanationText={this.props.confirmedExplanationText}
              buttonText={this.props.confirmedButtonText}
              onPress={this.props.confirmedButtonOnPress}
              isLoading={this.props.loadingInformation}
              checkOpacity={this.successCheckOpacity}
              bodyOpacity={this.successBodyOpacity}
              isLottie
            />
          )}
        </View>
        <Animated.View
          style={[
            styles.countdownContainer,
            { opacity: this.mainOpacity, zIndex: this.state.timerZIndex },
          ]}
        >
          <CountdownTimer
            expiredTimer={() => {}} // TODO: expired timer handling
            durationLimit={this.props.durationLimit}
            stateChangeLogs={this.props.stateChangeLogs}
          />
        </Animated.View>
      </Modal>
    );
  }
}

TimerModal.propTypes = {
  isVisible: PropTypes.bool.isRequired,
  image: PropTypes.number.isRequired,
  headerText: PropTypes.string.isRequired,
  explanationText: PropTypes.string.isRequired,
  closeModal: PropTypes.func.isRequired,
  durationLimit: PropTypes.number.isRequired,
  confirmPressed: PropTypes.func.isRequired,
  shippingLabelPressed: PropTypes.func.isRequired,
  confirmIsLoading: PropTypes.bool.isRequired,
  stateChangeLogs: PropTypes.arrayOf(
    PropTypes.shape({
      UpdatedAt: PropTypes.string.isRequired,
      From: PropTypes.string.isRequired,
      To: PropTypes.string.isRequired,
    }),
  ).isRequired,
  confirmedHeaderText: PropTypes.string.isRequired,
  confirmedExplanationText: PropTypes.string.isRequired,
  confirmedButtonText: PropTypes.string.isRequired,
  confirmedButtonOnPress: PropTypes.func.isRequired,
  loadingInformation: PropTypes.bool,
};

TimerModal.defaultProps = {
  loadingInformation: false,
};

export default TimerModal;
