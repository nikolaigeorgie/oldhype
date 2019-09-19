import React, { PureComponent } from 'react';
import { InteractionManager } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import BlankView from '../../components/Base/BlankView';
import Fade from '../../components/Base/Fade';
import { refreshTokensIfNecessary } from '../../redux/User/SellerProfiles/actions';
import SpinningCircleLoader from '../../components/Lottie/SpinningCircleLoader';
import styles from './styles';
import ProfileListingsScreen from '../ProfileScreen/ProfileListingsScreen';

class SellerProfileRedirect extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      presentSellerProfile:
        props.sellerStatus === 'approved' && this.props.refreshedTokens,
    };
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { sellerStatus, refreshedTokens } = nextProps;
    const { presentSellerProfile } = prevState;
    if (
      (sellerStatus === 'approved' && refreshedTokens) !== presentSellerProfile
    ) {
      return {
        presentSellerProfile: sellerStatus === 'approved' && refreshedTokens,
      };
    }
    return null;
  }

  componentDidMount() {
    InteractionManager.runAfterInteractions(() => {
      this.props.dispatch(refreshTokensIfNecessary());
    });
  }

  render() {
    const { sellerStatus, refreshedTokens } = this.props;
    if (sellerStatus === 'approved' && refreshedTokens) {
      return (
        <Fade
          style={styles.fade}
          visible={this.state.presentSellerProfile}
          speed={500}
        >
          <ProfileListingsScreen componentId={this.props.componentId} />
        </Fade>
      );
    }
    return (
      <BlankView>
        <SpinningCircleLoader isFullScreen />
      </BlankView>
    );
  }
}

SellerProfileRedirect.propTypes = {
  sellerStatus: PropTypes.string.isRequired,
  id: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  refreshedTokens: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  sellerStatus: state.user.sellerProfile.state,
  id: state.user.sellerProfile.id,
  refreshedTokens: state.user.sellerProfile.refreshedTokens,
});

export default connect(
  mapStateToProps,
  null,
)(SellerProfileRedirect);
