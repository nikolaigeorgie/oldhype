import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import BottomPanel from '../../BottomPanel';
import GetNotifiedSuccess from './GetNotifiedSuccess';
import GetNotifiedError from './GetNotifiedError';
import GetNotifiedPrompt from './GetNotifiedPrompt';

const modalHeight = ifIphoneX('42%') || '50%';

class GetNotifiedModalView extends PureComponent {
  render() {
    return (
      <BottomPanel
        closeModal={this.props.resetModal}
        modalVisibility={this.props.isVisible}
        modalHeight={modalHeight}
        backdropColor="transparent"
      >
        <GetNotifiedPrompt
          confirmNotifications={this.props.confirmNotifications}
          updateSize={this.props.updateSize}
          data={this.props.data}
          isDisabled={this.props.isDisabled}
          opacity={this.props.promptOpacity}
          isSuccess={this.props.isSuccess}
        />
        <GetNotifiedSuccess
          closeModal={this.props.resetModal}
          opacity={this.props.successOpacity}
          zIndex={this.props.statusZIndex}
          isSuccess={this.props.isSuccess}
        />
        <GetNotifiedError
          closeModal={this.props.resetModal}
          opacity={this.props.errorOpacity}
          zIndex={this.props.statusZIndex}
          isSuccess={this.props.isSuccess}
        />
      </BottomPanel>
    );
  }
}

GetNotifiedModalView.propTypes = {
  resetModal: PropTypes.func.isRequired,
  confirmNotifications: PropTypes.func.isRequired,
  isVisible: PropTypes.bool.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string.isRequired,
      listings: PropTypes.arrayOf(
        PropTypes.shape({
          asking_price: PropTypes.number,
        }),
      ),
    }),
  ),
  updateSize: PropTypes.func.isRequired,
  promptOpacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  errorOpacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  successOpacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  statusZIndex: PropTypes.number.isRequired,
  isDisabled: PropTypes.bool.isRequired,
  isSuccess: PropTypes.bool.isRequired,
};

GetNotifiedModalView.defaultProps = {
  data: [],
};

export default GetNotifiedModalView;
