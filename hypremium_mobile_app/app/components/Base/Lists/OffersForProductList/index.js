import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import { hideOfferFromSeller } from '../../../../redux/Inventory/Offers/actions';
import OffersForProductListView from './Views';
import OffersForProductListItem from '../../ListItems/OffersForProductListItem';
import OffersForProductListFooter from '../../ListFooters/OffersForProductListFooter';
import { triggerMediumHapticFeedback } from '../../../../lib/utils/DeviceUtils';
import { acceptOfferWithListingHelper } from '../../../../lib/utils/OffersUtils';
import { feesForListing } from '../../../../lib/utils/ListingUtils';
import { roundToFixed } from '../../../../lib/utils/NumberFormatter';

const keyExtractor = item => `OffersForProductList.${item.id}`;
const CHECK_MARK_ANIMATION_DURATION = 1800;
const ANIMATION_CLOSING_DURATION = 2000;
const MODAL_CLOSE_DURATION = 300;

class OffersForProductList extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      bottomModalIsVisible: false,
      selectedItem: {
        charge_amount: -1,
        size: '',
        product: { photos_thumb: [''], name: '' },
      },
      selectedIndex: -1,
      modalIsConfirmationView: false,
      modalSucceededOperation: false,
      modalFailedOperation: false,
      modalIsLoading: false,
    };

    this.closeModal = this.closeModal.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.renderFooter = this.renderFooter.bind(this);
    this.handleModalButtonPress = this.handleModalButtonPress.bind(this);
    this.handleShowAcceptModal = this.handleShowAcceptModal.bind(this);
    this.handleShowRejectModal = this.handleShowRejectModal.bind(this);
    this.handleAcceptOffer = this.handleAcceptOffer.bind(this);
    this.handleRejectOffer = this.handleRejectOffer.bind(this);
    this.resetStateAndCloseModal = this.resetStateAndCloseModal.bind(this);
  }

  async handleModalButtonPress() {
    this.setState({ modalIsLoading: true });

    if (this.state.modalIsConfirmationView) {
      await this.handleAcceptOffer();
    } else {
      await this.handleRejectOffer();
    }
  }

  async handleAcceptOffer() {
    const { dispatch, data, listingIDs, sellerProfileID } = this.props;

    try {
      await acceptOfferWithListingHelper(
        data[this.state.selectedIndex].id,
        listingIDs[0],
        sellerProfileID,
        dispatch,
      );

      triggerMediumHapticFeedback();
      this.setState({
        modalIsLoading: false,
        modalSucceededOperation: true,
      });
      this.resetStateAndCloseModal();

      // Handles refreshing/navigation post success
      const sellerStillHasOffersToAccept = listingIDs.length > 1;
      if (sellerStillHasOffersToAccept) {
        this.props.refreshOffersForProduct();
      } else {
        // TODO
        // if that was the last listing, e.g. array was length 1,
        // pop back and pass prop to refresh previous screen
        setTimeout(() => {
          Navigation.pop(this.props.componentId);
        }, ANIMATION_CLOSING_DURATION);
      }
    } catch (e) {
      console.log(e);
      this.setState({ modalFailedOperation: true, modalIsLoading: false });
      this.resetStateAndCloseModal();
      // await dispatch(listOffersForSeller(sellerProfileID));
    }
  }

  async handleRejectOffer() {
    const { dispatch, data, uuid } = this.props;
    try {
      await dispatch(
        hideOfferFromSeller(uuid, data[this.state.selectedIndex].id),
      );

      triggerMediumHapticFeedback();
      this.props.refreshOffersForProduct();
      this.setState({
        modalIsLoading: false,
        modalSucceededOperation: true,
      });
      this.resetStateAndCloseModal();
    } catch (e) {
      console.log(e);
      this.setState({ modalFailedOperation: true, modalIsLoading: false });
      this.resetStateAndCloseModal();
    }
  }

  handleShowAcceptModal(selectedItem, selectedIndex) {
    this.setState({
      modalIsConfirmationView: true,
      selectedItem,
      selectedIndex,
      bottomModalIsVisible: !this.state.bottomModalIsVisible,
    });
  }

  handleShowRejectModal(selectedItem, selectedIndex) {
    this.setState({
      modalIsConfirmationView: false,
      selectedItem,
      selectedIndex,
      bottomModalIsVisible: !this.state.bottomModalIsVisible,
    });
  }

  closeModal() {
    if (this.state.bottomModalIsVisible && !this.state.modalIsLoading) {
      this.setState({ bottomModalIsVisible: !this.state.bottomModalIsVisible });
    }
  }

  resetStateAndCloseModal() {
    setTimeout(() => {
      this.closeModal();
    }, CHECK_MARK_ANIMATION_DURATION);

    setTimeout(() => {
      // Modal must be fully animated to close before resetting view.
      this.setState({
        selectedItem: {
          charge_amount: -1,
          size: '',
          product: {
            photos_thumb: [''],
            name: '',
          },
        },
        modalIsConfirmationView: false,
        modalSucceededOperation: false,
        modalFailedOperation: false,
        modalIsLoading: false,
      });
    }, CHECK_MARK_ANIMATION_DURATION + MODAL_CLOSE_DURATION);
  }

  renderItem(item) {
    const isLastItem = this.props.data.length - 1 === item.index;
    return (
      <OffersForProductListItem
        item={item.item}
        isLastItem={isLastItem}
        index={item.index}
        onPressAccept={this.handleShowAcceptModal}
        onPressHide={this.handleShowRejectModal}
      />
    );
  }

  renderFooter() {
    // TODO implement pagination, and set loading prop correctly in parent's parent
    return <OffersForProductListFooter isLoading={this.props.isLoading} />;
  }

  render() {
    return (
      <OffersForProductListView
        data={this.props.data}
        onPressHeader={this.onPressHeader}
        renderItem={this.renderItem}
        renderFooter={this.renderFooter}
        keyExtractor={keyExtractor}
        // below is modal logic
        closeModal={this.closeModal}
        bottomModalIsVisible={this.state.bottomModalIsVisible}
        item={this.state.selectedItem}
        onPressModalButton={this.handleModalButtonPress}
        modalIsConfirmationView={this.state.modalIsConfirmationView}
        modalSucceededOperation={this.state.modalSucceededOperation}
        modalFailedOperation={this.state.modalFailedOperation}
        modalIsLoading={this.state.modalIsLoading}
        totalAmount={roundToFixed(
          this.state.selectedItem.charge_amount / 100 -
            feesForListing(this.state.selectedItem.charge_amount / 100),
        )}
        feesAmount={feesForListing(this.state.selectedItem.charge_amount / 100)}
      />
    );
  }
}

OffersForProductList.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      charge_amount: PropTypes.number.isRequired,
      product_id: PropTypes.number.isRequired,
      size: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  listingIDs: PropTypes.arrayOf(PropTypes.number.isRequired).isRequired,
  isLoading: PropTypes.bool.isRequired,
  dispatch: PropTypes.func.isRequired,
  refreshOffersForProduct: PropTypes.func.isRequired,
  sellerProfileID: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
  sellerProfileID: state.user.sellerProfile.id,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(OffersForProductList);
