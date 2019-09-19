import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PaymentSettingsScreenView from './Views';
import { setDefaultCard } from '../../../redux/User/Data/actions';
import { triggerHapticFeedback } from '../../../lib/utils/DeviceUtils';

class PaymentSettingsScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      addCardModalVisibility: false,
      setDefaultModalVisibility: false,
      selectedCard: null,
    };

    this.toggleAddCardModal = this.toggleAddCardModal.bind(this);
    this.toggleSetDefaultModal = this.toggleSetDefaultModal.bind(this);
    this.handleSetDefault = this.handleSetDefault.bind(this);
  }

  async handleSetDefault() {
    const { uuid, dispatch } = this.props;
    if (this.state.loading) return;
    await this.setState({ loading: true });
    try {
      await dispatch(setDefaultCard(uuid, this.state.selectedCard.cardId));
      triggerHapticFeedback();
      this.toggleSetDefaultModal(null);
    } catch (e) {
      console.log(e);
    }
    await this.setState({ loading: false });
  }

  toggleAddCardModal() {
    this.setState({
      addCardModalVisibility: !this.state.addCardModalVisibility,
    });
  }

  toggleSetDefaultModal(item) {
    this.setState({
      setDefaultModalVisibility: !this.state.setDefaultModalVisibility,
      selectedCard: item,
    });
  }

  render() {
    return (
      <PaymentSettingsScreenView
        toggleAddCardModal={this.toggleAddCardModal}
        addCardModalVisibility={this.state.addCardModalVisibility}
        toggleSetDefaultModal={this.toggleSetDefaultModal}
        setDefaultModalVisibility={this.state.setDefaultModalVisibility}
        handleSetDefault={this.handleSetDefault}
      />
    );
  }
}

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(PaymentSettingsScreen);
