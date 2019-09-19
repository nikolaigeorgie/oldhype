import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import Icon from 'react-icons-kit';
import { connect } from 'react-redux';
import { updateOrderState } from '../../../../../../../services/shipping/orderProfile/actions';
import { check, x } from 'react-icons-kit/feather';
import RejectionForm from './RejectionForm';
import './index.css';

class UpdateState extends PureComponent {
  constructor(props) {
    super(props);
    this.state = { showRejectionForm: false };
    this.launchPopUp = this.launchPopUp.bind(this);
    this.handleReject = this.handleReject.bind(this);
    this.handleAccept = this.handleAccept.bind(this);
  }

  handleAccept() {
    this.launchPopUp('accept');
  }

  handleReject() {
    this.launchPopUp('reject');
  }

  launchPopUp(key) {
    if (window.confirm(this.props.messages[key])) {
      const { id } = this.props;
      const eventType = this.props.eventTypes[key];
      if (eventType === 'warehouse_reject') {
        this.setState({ showRejectionForm: true });
      } else {
        this.props.updateOrderState(id, this.props.eventTypes[key]);
      }
    }
  }

  render() {
    if (this.state.showRejectionForm) {
      return (
        <RejectionForm
          dispatch={this.props.dispatch}
          id={this.props.id}
          orderId={this.props.orderId}
        />
      );
    }
    return (
      <div className={'confirm-order update-state'}>
        <div className={'update-state-header'}>
          <p
            style={{
              fontWeight: 'bold',
              fontFamily: 'Helvetica'
            }}
          >
            Hypremium.
          </p>
        </div>
        <div className={'update-state-content'}>
          {this.props.children}
          <div className={'button-container'}>
            {this.props.eventTypes.accept !== 'no_event' && (
              <button onClick={this.handleAccept} id="accept">
                <Icon icon={check} />
              </button>
            )}
            {this.props.eventTypes.reject !== 'no_event' && (
              <button onClick={this.handleReject} id="reject">
                <Icon icon={x} />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
}

UpdateState.defaultProps = {
  eventTypes: {
    accept: 'no_event',
    reject: 'no_event'
  }
};

UpdateState.propTypes = {
  eventTypes: PropTypes.shape({
    accept: PropTypes.string,
    reject: PropTypes.string
  }),
  messages: PropTypes.shape({
    accept: PropTypes.string,
    reject: PropTypes.string
  })
};

const mapDispatchToProps = dispatch => ({
  dispatch: dispatch,
  updateOrderState: (id, eventType) => {
    dispatch(updateOrderState(id, eventType));
  }
});

export default connect(
  null,
  mapDispatchToProps
)(UpdateState);
