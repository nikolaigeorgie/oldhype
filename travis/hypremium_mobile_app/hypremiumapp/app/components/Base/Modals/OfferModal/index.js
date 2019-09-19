import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Animated } from 'react-native';
import Modal from 'react-native-modal';
import { connect } from 'react-redux';
import {
  handleAcceptOfferWithListing,
  listOffersForSeller,
} from '../../../../redux/Inventory/Offers/actions';
import CloseButton from '../../Buttons/CloseButton';
import OfferSuccessView from './OfferSuccessView';
import OfferErrorView from './OfferErrorView';
import OfferModalView from './OfferModalView';
import styles from './styles';

class OfferModal extends PureComponent {
  constructor(props) {
    super(props);
    this.promptOpacity = new Animated.Value(1);
    this.successOpacity = new Animated.Value(0);
    this.errorOpacity = new Animated.Value(0);
    this.acceptOffer = this.acceptOffer.bind(this);
    this.resetView = this.resetView.bind(this);
    this.resetView = this.resetView.bind(this);
    this.toggleModal = this.toggleModal.bind(this);
  }

  async acceptOffer() {
    const {
      dispatch,
      item: {
        id,
        listing: { id: lid },
      },
      sellerProfileID,
    } = this.props;

    try {
      await dispatch(handleAcceptOfferWithListing(id, lid));
      await dispatch(listOffersForSeller(sellerProfileID));
      this.animateToCompletion(this.successOpacity);
    } catch (e) {
      console.log(e);
      this.animateToCompletion(this.errorOpacity);
      await dispatch(listOffersForSeller(sellerProfileID));
    }
  }

  animateToCompletion(statusView) {
    Animated.parallel([
      Animated.spring(this.promptOpacity, {
        toValue: 0,
      }),
      Animated.spring(statusView, {
        toValue: 1,
      }),
    ]).start();
  }

  resetView() {
    this.promptOpacity = new Animated.Value(1);
    this.successOpacity = new Animated.Value(0);
    this.errorOpacity = new Animated.Value(0);
  }

  toggleModal() {
    this.props.toggleModal(false);
  }

  render() {
    return (
      <Modal
        animationIn="slideInUp"
        isVisible={this.props.isVisible}
        style={styles.mainContainer}
        onModalHide={this.resetView}
      >
        <View style={styles.popupContainer}>
          <CloseButton toggleModal={this.toggleModal} />
          <OfferModalView
            photo={this.props.photo}
            price={this.props.price}
            isVisible={this.props.isVisible}
            toggleModal={this.props.toggleModal}
            acceptOffer={this.acceptOffer}
            opacity={this.promptOpacity}
          />
          <OfferSuccessView opacity={this.successOpacity} />
          <OfferErrorView opacity={this.errorOpacity} />
        </View>
      </Modal>
    );
  }
}

OfferModal.propTypes = {
  photo: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  isVisible: PropTypes.bool.isRequired,
  toggleModal: PropTypes.func.isRequired,
  dispatch: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  sellerProfileID: state.user.sellerProfile.id,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(OfferModal);
