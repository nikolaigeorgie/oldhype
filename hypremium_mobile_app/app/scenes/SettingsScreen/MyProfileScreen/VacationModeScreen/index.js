import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import VacationModeScreenView from './Views';
import { twoButtonAlert } from '../../../../lib/utils/AlertUtils';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import { toggleVacationMode } from '../../../../redux/User/SellerProfiles/actions';
import { listingsToVacationMode } from '../../../../redux/Inventory/Listings/actions';

const ENABLE_IOS_BLURB =
  'This will hide all of your active listings from all buyers.';
const DISABLE_IOS_BLURB =
  'This will show all of your hidden listings, and make them purchasable again.';

class VacationModeScreen extends Component {
  constructor(props) {
    super(props);
    this.state = { loading: false };
    this.onValueChange = this.onValueChange.bind(this);
    this.handleModal = this.handleModal.bind(this);
  }

  async onValueChange() {
    await this.setState({ loading: true });
    try {
      const { sellerId, dispatch, isVacationMode } = this.props;
      await dispatch(toggleVacationMode(!isVacationMode, sellerId));
      await dispatch(
        listingsToVacationMode({ enable: !isVacationMode }, sellerId),
      );
    } catch (err) {
      const { sellerId, dispatch } = this.props;
      await dispatch(toggleVacationMode(false, sellerId));
      reportError(err);
    }
    await this.setState({ loading: false });
  }

  handleModal() {
    twoButtonAlert(
      'Are you sure?',
      `${this.props.isVacationMode ? DISABLE_IOS_BLURB : ENABLE_IOS_BLURB}`,
      {
        text: 'Cancel',
        onPress: null,
        style: 'cancel',
      },
      {
        text: 'OK',
        onPress: this.onValueChange,
      },
    );
  }

  render() {
    return (
      <VacationModeScreenView
        componentId={this.props.componentId}
        isVacationMode={this.props.isVacationMode}
        handleModal={this.handleModal}
        onValueChange={this.onValueChange}
        loading={this.state.loading}
      />
    );
  }
}

VacationModeScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
  sellerId: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  isVacationMode: PropTypes.bool.isRequired,
};

const mapStateToProps = state => ({
  sellerId: state.user.sellerProfile.id,
  isVacationMode: state.user.sellerProfile.vacationMode,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(VacationModeScreen);
