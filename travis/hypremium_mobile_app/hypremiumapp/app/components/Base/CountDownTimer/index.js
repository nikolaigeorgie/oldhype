import React, { Component } from 'react';
import { Text, View } from 'react-native';
import moment from 'moment';
import PropTypes from 'prop-types';
import styles from './styles';
import SpinningCircleLoader from '../../Lottie/SpinningCircleLoader';

class CountdownTimer extends Component {
  constructor(props) {
    super(props);

    const [lastChangeLog] = props.stateChangeLogs.slice(-1);
    const datePosted = moment(lastChangeLog.UpdatedAt);
    const dateExpiring = datePosted.add(props.durationLimit, 'days');

    this.state = {
      loading: true,
      hours: 0,
      minutes: 0,
      seconds: 0,
      dateExpiring,
    };

    this.updateTime = this.updateTime.bind(this);
  }

  componentDidMount() {
    this.timer = setInterval(this.updateTime, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  updateTime() {
    const SECONDS_IN_HOUR = 3600;
    const SECONDS_IN_MINUTE = 60;
    const currentDate = moment();

    const diffInSeconds = moment
      .duration(this.state.dateExpiring.diff(currentDate))
      .asSeconds();
    let hours;
    let minutes;
    let seconds;

    if (diffInSeconds < 1) {
      hours = '00';
      minutes = '00';
      seconds = '00';
      this.props.expiredTimer();
    } else {
      hours = Math.floor(diffInSeconds / SECONDS_IN_HOUR);
      minutes = Math.floor((diffInSeconds % 3600) / SECONDS_IN_MINUTE);
      seconds = Math.floor(
        (diffInSeconds % SECONDS_IN_HOUR) % SECONDS_IN_MINUTE,
      );

      hours = hours < 10 ? `0${hours}` : hours;
      minutes = minutes < 10 ? `0${minutes}` : minutes;
      seconds = seconds < 10 ? `0${seconds}` : seconds;
    }

    this.setState({
      hours,
      minutes,
      seconds,
      loading: false,
    });
  }

  renderTimer() {
    return (
      <Text style={styles.text}>
        {this.state.hours}:{this.state.minutes}:{this.state.seconds}
      </Text>
    );
  }

  render() {
    return (
      <View style={styles.containerView}>
        {this.state.loading ? (
          <SpinningCircleLoader isDark style={styles.spinner} />
        ) : (
          this.renderTimer()
        )}
      </View>
    );
  }
}

CountdownTimer.propTypes = {
  expiredTimer: PropTypes.func.isRequired,
  durationLimit: PropTypes.number.isRequired,
  stateChangeLogs: PropTypes.arrayOf(
    PropTypes.shape({
      UpdatedAt: PropTypes.string.isRequired,
      From: PropTypes.string.isRequired,
      To: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default CountdownTimer;
