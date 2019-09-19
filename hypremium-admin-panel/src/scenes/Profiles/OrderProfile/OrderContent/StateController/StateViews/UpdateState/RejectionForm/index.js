import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Dropdown from 'react-dropdown';
import { Progress } from 'react-sweet-progress';
import 'react-sweet-progress/lib/style.css';
import {
  addRejectionNotes,
  rejectOrder
} from '../../../../../../../../lib/RejectProductUtils';
import 'react-dropdown/style.css';
import './index.css';
import { getOrder } from '../../../../../../../../services/shipping/orderProfile/actions.js';

const REJECTION_REASONS = [
  'Missing item (Lids, dust bag, lace lock, extra laces, strap, etc.)',
  'Damaged',
  'No Original Box',
  'Replacement Box',
  'Yellowing(From Age and Wear)',
  'Missing insoles(Replacement / No Insoles)',
  'Scuff marks(From Manufacturer or Wear)',
  'Minor Manufacturing Defects',
  'Cut or tear(From Manufacturer or Wear)',
  'Wrong Size'
];

class RejectionForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      rejection_notes: '',
      rejection_reason: '',
      status: 'active',
      showProgress: false
    };
    this.handleNotesChange = this.handleNotesChange.bind(this);
    this.onSelect = this.onSelect.bind(this);
    this.rejectItem = this.rejectItem.bind(this);
    this.checkForError = this.checkForError.bind(this);
  }

  handleNotesChange(event) {
    this.setState({ rejection_notes: event.target.value });
  }

  onSelect(event) {
    this.setState({ rejection_reason: event.value });
  }

  checkForError(arr) {
    if (!Array.isArray(arr)) {
      this.setState({ status: 'error' });
    }
    let error = false;
    arr.forEach(async item => {
      if (item.response !== undefined && item.response.status !== undefined) {
        if (item.response.status === 400) {
          error = true;
        }
      }
    });
    this.setState({ status: error ? 'error' : 'success' });
  }

  async rejectItem() {
    const approveReject = window.confirm(
      'Are you sure you want to reject this order?'
    );
    if (!approveReject) return;

    await this.setState({ showProgress: true });
    const { orderId: id, id: order_number } = this.props;
    const { rejection_notes, rejection_reason } = this.state;
    const body = {
      id,
      order_number,
      rejection_notes,
      rejection_reason
    };

    try {
      await addRejectionNotes(body);
      await this.setState({ progress: 50 });
      await addRejectionNotes(body);
      await rejectOrder(order_number);
      await this.setState({ progress: 100 });
      await this.setState({ status: 'success' }, () => {
        setTimeout(() => {
          this.props.dispatch(getOrder(id));
        }, 2000);
      });
    } catch (e) {
      await this.setState({ status: 'error' });
    }
  }

  render() {
    return (
      <div className="form-wrapper">
        <h4>Rejection Reason: </h4>
        <div className="progress-bar">
          <Progress
            theme={{
              success: { color: '#03ca67' },
              error: { color: '#ef492c' },
              default: { color: '#03ca67' }
            }}
            percent={this.state.progress}
            status={this.state.status}
          />
        </div>
        <Dropdown
          options={REJECTION_REASONS}
          onChange={this.onSelect}
          value={this.state.rejection_reason}
          placeholder="Select an option"
        />
        <h4>Rejection Notes: </h4>
        <textarea
          className="form-text-area"
          type="text"
          value={this.state.rejection_notes}
          onChange={this.handleNotesChange}
        />
        <div className="reject-form-submit-button">
          <button
            className="confirm-rejection-button"
            onClick={this.rejectItem}
          >
            confirm rejection
          </button>
        </div>
      </div>
    );
  }
}

RejectionForm.propTypes = {
  dispatch: PropTypes.func.isRequired,
  id: PropTypes.string.isRequired,
  orderId: PropTypes.number.isRequired
};

export default RejectionForm;
