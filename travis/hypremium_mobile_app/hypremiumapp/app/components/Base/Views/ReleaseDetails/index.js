import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import ReleaseDetailsView from './ReleaseDetailsView';
import { countdownFromTo } from '../../../../lib/utils/CountdownTimer';

class ReleaseDetails extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      timeTillRelease: countdownFromTo(
        moment(),
        moment(props.item.release_date),
      ),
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
    this.setState({
      timeTillRelease: countdownFromTo(
        moment(),
        moment(this.props.item.release_date),
      ),
    });
  }

  render() {
    return (
      <ReleaseDetailsView
        item={this.props.item}
        timeTillRelease={this.state.timeTillRelease}
      />
    );
  }
}

ReleaseDetails.propTypes = {
  item: PropTypes.shape({
    release_date: PropTypes.string.isRequired,
  }).isRequired,
};

export default ReleaseDetails;
