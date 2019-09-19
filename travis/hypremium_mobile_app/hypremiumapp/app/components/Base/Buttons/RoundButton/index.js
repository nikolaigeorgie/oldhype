import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import RoundButtonView from './Views/index';

class RoundButton extends PureComponent {
  render() {
    return <RoundButtonView {...this.props} />;
  }
}

RoundButton.propTypes = {
  image: PropTypes.number.isRequired,
  onPress: PropTypes.func.isRequired,
  backgroundColor: PropTypes.string.isRequired,
  touchId: PropTypes.bool,
  faceId: PropTypes.bool,
};

RoundButton.defaultProps = {
  touchId: false,
  faceId: false,
};

export default RoundButton;
