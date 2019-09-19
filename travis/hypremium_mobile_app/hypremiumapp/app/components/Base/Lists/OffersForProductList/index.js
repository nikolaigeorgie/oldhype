import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import OffersForProductListView from './Views';
import OffersForProductListItem from '../../ListItems/OffersForProductListItem';
import OffersForProductListFooter from '../../ListFooters/OffersForProductListFooter';

const keyExtractor = item => `OffersForProductList.${item.id}`;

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
      modalIsConfirmationView: false,
      modalSucceededOperation: false,
      modalIsLoading: false,
    };

    this.closeModal = this.closeModal.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.renderFooter = this.renderFooter.bind(this);
    this.handleModalButtonPress = this.handleModalButtonPress.bind(this);
    this.handleShowAcceptModal = this.handleShowAcceptModal.bind(this);
    this.handleShowRejectModal = this.handleShowRejectModal.bind(this);
  }

  async handleModalButtonPress() {
    this.setState({ modalIsLoading: true });

    if (this.state.modalIsConfirmationView) {
    } else {
    }

    // TODO fake timeout to experience the flow
    setTimeout(() => {
      this.setState({ modalIsLoading: false, modalSucceededOperation: true });
    }, 1500);

    setTimeout(() => {
      this.setState({
        bottomModalIsVisible: false,
        selectedItem: {
          charge_amount: -1,
          size: '',
          product: { photos_thumb: [''], name: '' },
        },
        modalIsConfirmationView: false,
        modalSucceededOperation: false,
        modalIsLoading: false,
      });
    }, 4000);

    // const {
    //   dispatch,
    //   item: {
    //     id,
    //     listing: { id: lid },
    //   },
    //   sellerProfileID,
    // } = this.props;
    //
    // try {
    //   await dispatch(handleAcceptOfferWithListing(id, lid));
    //   await dispatch(listOffersForSeller(sellerProfileID));
    //   this.animateToCompletion(this.successOpacity);
    // } catch (e) {
    //   console.log(e);
    //   this.animateToCompletion(this.errorOpacity);
    //   await dispatch(listOffersForSeller(sellerProfileID));
    // }
  }

  handleShowAcceptModal(selectedItem) {
    this.setState({
      modalIsConfirmationView: true,
      selectedItem,
      bottomModalIsVisible: !this.state.bottomModalIsVisible,
    });
  }

  handleShowRejectModal(selectedItem) {
    this.setState({
      modalIsConfirmationView: false,
      selectedItem,
      bottomModalIsVisible: !this.state.bottomModalIsVisible,
    });
  }

  closeModal() {
    if (this.state.bottomModalIsVisible) {
      this.setState({ bottomModalIsVisible: !this.state.bottomModalIsVisible });
    }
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
        modalIsLoading={this.state.modalIsLoading}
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
  isLoading: PropTypes.bool.isRequired,
};

export default OffersForProductList;
