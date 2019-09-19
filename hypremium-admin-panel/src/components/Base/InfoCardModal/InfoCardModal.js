import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';

import Modal from 'react-modal';
import InfoCard from '../InfoCard/InfoCard';
import './InfoCardModal.css';

export default class InfoCardModal extends PureComponent {
  render() {
    return (
      <Modal
        className='InfoCardModal'
        overlayClassName='InfoCardOverlay'
        isOpen={this.props.isOpen}
        onRequestClose={this.props.onRequestClose}
        shouldCloseOnOverlayClick
        ariaHideApp={false}
      >
        <InfoCard title={this.props.title}>
          {this.props.children}
        </InfoCard>
      </Modal>
    );
  }
}

InfoCardModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  title: PropTypes.string,
  onRequestClose: PropTypes.func.isRequired,
};
