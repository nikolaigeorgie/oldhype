import React, { PureComponent } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import Intercom from 'react-native-intercom';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import styles from './styles';
import WhiteButton from '../../Base/Buttons/WhiteButton';
import { Images } from '../../../themes';
import SettingsCustomNavBar from '../../Base/NavBars/SettingsCustomNavBar';
import RedXAnimation from '../../Lottie/RedXAnimation';
import { refreshUser } from '../../../lib/UserApi';

class SellerRejected extends PureComponent {
  constructor(props) {
    super(props);
    this.navBarOnPressLeft = this.navBarOnPressLeft.bind(this);
    this.navigateToContact = this.navigateToContact.bind(this);
  }

  async navBarOnPressLeft() {
    const { dispatch } = this.props;
    await refreshUser(dispatch);
    Navigation.pop(this.props.componentId, {
      passProps: { refreshUser: true },
    });
  }

  navigateToContact() {
    Intercom.displayConversationsList();
  }

  render() {
    const { isTabView } = this.props;
    return (
      <View style={styles.mainContainer}>
        <SettingsCustomNavBar
          title="Rejected"
          isWhite={false}
          leftImage={isTabView ? null : Images.backArrowIcon}
          onPressLeft={this.navBarOnPressLeft}
        />
        <View style={styles.mainContainer}>
          <View style={styles.centerNoContent}>
            <RedXAnimation />
            <View style={styles.textContainer}>
              <Text style={styles.noContentText}>
                Your application has been rejected.
              </Text>
            </View>
          </View>
          <View
            style={[styles.buttonContainer, { bottom: isTabView ? '10%' : 0 }]}
          >
            <WhiteButton
              text="CONTACT SUPPORT"
              onPress={this.navigateToContact}
            />
          </View>
        </View>
      </View>
    );
  }
}

SellerRejected.propTypes = {
  isTabView: PropTypes.bool,
  dispatch: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
};

SellerRejected.defaultProps = {
  isTabView: false,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(SellerRejected);
