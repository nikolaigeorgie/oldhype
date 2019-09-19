import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import ModalWrapperView from './View';

class ModalWrapper extends PureComponent {
  render() {
    const { renderView } = this.props;
    return <ModalWrapperView>{renderView()}</ModalWrapperView>;
  }
}

ModalWrapper.propTypes = {
  renderView: PropTypes.func.isRequired,
};

export default ModalWrapper;
