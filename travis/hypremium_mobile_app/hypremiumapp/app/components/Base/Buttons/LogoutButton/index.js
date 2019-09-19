import React, { Component } from 'react';
import { TouchableOpacity, Text, Image } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { logOutButtonPress } from '../../../../lib/utils/UserUtils';
import Images from '../../../../themes/Images';
import styles from './styles';

class LogoutButton extends Component {
  constructor(props) {
    super(props);

    this.handleLogOut = this.handleLogOut.bind(this);
  }

  handleLogOut() {
    logOutButtonPress(this.props.uuid, this.props.dispatch);
  }

  render() {
    return (
      <TouchableOpacity
        style={styles.mainContainer}
        onPress={this.handleLogOut}
      >
        <Image
          source={Images.logoutIcon}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.text}>Log Out</Text>
      </TouchableOpacity>
    );
  }
}

LogoutButton.propTypes = {
  uuid: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(LogoutButton);
