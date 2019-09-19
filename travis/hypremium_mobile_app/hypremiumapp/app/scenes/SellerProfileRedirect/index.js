import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import BlankView from '../../components/Base/BlankView';
import Fade from '../../components/Base/Fade';
import NewListingsScreen from '../ProfileScreen/NewListingsScreen';
import {
  refreshTokensIfNecessary,
  updateSellerProfile,
} from '../../redux/User/SellerProfiles/actions';
import { refreshSellerInfo } from '../../lib/AmplifyUtils';
import SpinningCircleLoader from '../../components/Lottie/SpinningCircleLoader';
import styles from './styles';

class SellerProfileRedirect extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      presentSellerProfile:
        props.sellerStatus === 'approved' && this.props.refreshedTokens,
    };
    this.handleRefresh = this.handleRefresh.bind(this);
    this.showListingsPage = this.showListingsPage.bind(this);
  }

  componentDidMount() {
    this.props.dispatch(refreshTokensIfNecessary(this.handleRefresh));
  }

  async componentDidUpdate(prevProps) {
    if (
      (prevProps.sellerStatus === 'pending' || !prevProps.sellerStatus) &&
      this.props.sellerStatus === 'approved'
    ) {
      await this.props.dispatch(refreshTokensIfNecessary(this.handleRefresh));
    }
  }

  async handleRefresh() {
    const { id } = this.props;
    await Promise.all([
      this.props.dispatch(updateSellerProfile(id, true)),
      this.props.dispatch(refreshSellerInfo()),
    ]);
  }

  showListingsPage() {
    this.setState({ presentSellerProfile: true });
  }

  render() {
    const { sellerStatus } = this.props;
    if (sellerStatus === 'approved' && this.props.refreshedTokens) {
      if (!this.state.presentSellerProfile) {
        this.showListingsPage();
      }
      return (
        <Fade
          style={styles.fade}
          visible={this.state.presentSellerProfile}
          speed={500}
        >
          <NewListingsScreen />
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
